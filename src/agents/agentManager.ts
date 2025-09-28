import { playlistAgent, type AgentState, type AgentTask } from './playlistAgent';

export interface AgentManagerState {
  agents: Map<string, any>;
  globalState: GlobalAgentState;
  communication: AgentCommunication;
  coordination: AgentCoordination;
}

export interface GlobalAgentState {
  userProfile: UserProfile;
  systemPreferences: SystemPreferences;
  activeSessions: ActiveSession[];
  performanceMetrics: PerformanceMetrics;
}

export interface UserProfile {
  id: string;
  name: string;
  preferences: any;
  behaviorPatterns: any;
  learningHistory: any[];
  lastActive: Date;
}

export interface SystemPreferences {
  autoLearning: boolean;
  proactiveRecommendations: boolean;
  privacyLevel: 'low' | 'medium' | 'high';
  notificationSettings: NotificationSettings;
  performanceMode: 'balanced' | 'fast' | 'quality';
}

export interface ActiveSession {
  id: string;
  agentId: string;
  startTime: Date;
  lastActivity: Date;
  context: any;
  status: 'active' | 'idle' | 'suspended';
}

export interface PerformanceMetrics {
  totalRequests: number;
  successRate: number;
  averageResponseTime: number;
  userSatisfaction: number;
  learningAccuracy: number;
}

export interface AgentCommunication {
  messageQueue: AgentMessage[];
  eventBus: Map<string, Function[]>;
  sharedMemory: Map<string, any>;
}

export interface AgentCoordination {
  taskDistribution: TaskDistribution;
  conflictResolution: ConflictResolution;
  loadBalancing: LoadBalancing;
}

export interface AgentMessage {
  id: string;
  from: string;
  to: string;
  type: string;
  payload: any;
  timestamp: Date;
  priority: number;
}

export interface TaskDistribution {
  strategy: 'round_robin' | 'priority_based' | 'load_based' | 'capability_based';
  currentAgent: number;
  agentCapabilities: Map<string, string[]>;
}

export interface ConflictResolution {
  strategy: 'first_wins' | 'priority_based' | 'consensus' | 'user_choice';
  conflictHistory: ConflictRecord[];
}

export interface LoadBalancing {
  enabled: boolean;
  maxLoadPerAgent: number;
  currentLoads: Map<string, number>;
  loadThreshold: number;
}

export interface ConflictRecord {
  id: string;
  agents: string[];
  conflictType: string;
  resolution: string;
  timestamp: Date;
}

export class AgentManager {
  private state: AgentManagerState;
  private isRunning: boolean = false;
  private heartbeatInterval: NodeJS.Timeout | null = null;

  constructor() {
    this.state = {
      agents: new Map(),
      globalState: {
        userProfile: {
          id: 'user_' + Date.now(),
          name: 'User',
          preferences: {},
          behaviorPatterns: {},
          learningHistory: [],
          lastActive: new Date()
        },
        systemPreferences: {
          autoLearning: true,
          proactiveRecommendations: true,
          privacyLevel: 'medium',
          notificationSettings: {
            email: false,
            push: true,
            inApp: true
          },
          performanceMode: 'balanced'
        },
        activeSessions: [],
        performanceMetrics: {
          totalRequests: 0,
          successRate: 0,
          averageResponseTime: 0,
          userSatisfaction: 0,
          learningAccuracy: 0
        }
      },
      communication: {
        messageQueue: [],
        eventBus: new Map(),
        sharedMemory: new Map()
      },
      coordination: {
        taskDistribution: {
          strategy: 'capability_based',
          currentAgent: 0,
          agentCapabilities: new Map()
        },
        conflictResolution: {
          strategy: 'priority_based',
          conflictHistory: []
        },
        loadBalancing: {
          enabled: true,
          maxLoadPerAgent: 10,
          currentLoads: new Map(),
          loadThreshold: 0.8
        }
      }
    };

    this.initializeAgents();
  }

  // Initialize all agents
  private initializeAgents(): void {
    // Register playlist agent
    this.registerAgent('playlist', playlistAgent, [
      'generate_playlist',
      'analyze_mood',
      'learn_preferences',
      'optimize_recommendations'
    ]);

    // Register other agents (can be added later)
    // this.registerAgent('mood', moodAgent, ['detect_mood', 'analyze_emotions']);
    // this.registerAgent('social', socialAgent, ['share_playlist', 'collaborate']);
  }

  // Register an agent
  registerAgent(id: string, agent: any, capabilities: string[]): void {
    this.state.agents.set(id, agent);
    this.state.coordination.taskDistribution.agentCapabilities.set(id, capabilities);
    this.state.coordination.loadBalancing.currentLoads.set(id, 0);
    
    console.log(` Registered agent: ${id} with capabilities: ${capabilities.join(', ')}`);
  }

  // Start the agent manager
  async start(): Promise<void> {
    this.isRunning = true;
    console.log(' Agent Manager started');

    // Start all registered agents
    for (const [id, agent] of this.state.agents) {
      if (agent.start) {
        await agent.start();
        this.state.globalState.activeSessions.push({
          id: `session_${id}_${Date.now()}`,
          agentId: id,
          startTime: new Date(),
          lastActivity: new Date(),
          context: {},
          status: 'active'
        });
      }
    }

    // Start coordination services
    this.startHeartbeat();
    this.startTaskCoordinator();
    this.startConflictResolver();
  }

  // Stop the agent manager
  async stop(): Promise<void> {
    this.isRunning = false;
    console.log(' Agent Manager stopped');

    // Stop all agents
    for (const [id, agent] of this.state.agents) {
      if (agent.stop) {
        await agent.stop();
      }
    }

    // Stop coordination services
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
    }

    // Clear active sessions
    this.state.globalState.activeSessions = [];
  }

  // Execute a task through the appropriate agent
  async executeTask(taskType: string, data: any, priority: number = 1): Promise<any> {
    const startTime = Date.now();
    
    try {
      // Find the best agent for this task
      const agentId = this.selectAgentForTask(taskType);
      
      if (!agentId) {
        throw new Error(`No agent available for task type: ${taskType}`);
      }

      // Check load balancing
      if (!this.canHandleTask(agentId)) {
        throw new Error(`Agent ${agentId} is overloaded`);
      }

      // Update load
      this.updateAgentLoad(agentId, 1);

      // Execute task
      const agent = this.state.agents.get(agentId);
      const result = await this.executeAgentTask(agent, taskType, data);

      // Update metrics
      this.updatePerformanceMetrics(startTime, true);

      // Update load
      this.updateAgentLoad(agentId, -1);

      return result;
    } catch (error) {
      this.updatePerformanceMetrics(startTime, false);
      throw error;
    }
  }

  // Send message between agents
  sendMessage(from: string, to: string, type: string, payload: any, priority: number = 1): void {
    const message: AgentMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      from,
      to,
      type,
      payload,
      timestamp: new Date(),
      priority
    };

    this.state.communication.messageQueue.push(message);
    this.processMessageQueue();
  }

  // Subscribe to agent events
  subscribe(event: string, callback: Function): void {
    if (!this.state.communication.eventBus.has(event)) {
      this.state.communication.eventBus.set(event, []);
    }
    this.state.communication.eventBus.get(event)!.push(callback);
  }

  // Emit event to all subscribers
  emit(event: string, data: any): void {
    const subscribers = this.state.communication.eventBus.get(event) || [];
    subscribers.forEach(callback => {
      try {
        callback(data);
      } catch (error) {
        console.error(`Error in event callback for ${event}:`, error);
      }
    });
  }

  // Get agent status
  getAgentStatus(agentId: string): any {
    const agent = this.state.agents.get(agentId);
    if (!agent) {
      return null;
    }

    const session = this.state.globalState.activeSessions.find(s => s.agentId === agentId);
    const load = this.state.coordination.loadBalancing.currentLoads.get(agentId) || 0;

    return {
      id: agentId,
      status: session?.status || 'inactive',
      load,
      capabilities: this.state.coordination.taskDistribution.agentCapabilities.get(agentId) || [],
      lastActivity: session?.lastActivity || null
    };
  }

  // Get system status
  getSystemStatus(): any {
    return {
      isRunning: this.isRunning,
      totalAgents: this.state.agents.size,
      activeSessions: this.state.globalState.activeSessions.length,
      performanceMetrics: this.state.globalState.performanceMetrics,
      messageQueueSize: this.state.communication.messageQueue.length
    };
  }

  // Private helper methods
  private selectAgentForTask(taskType: string): string | null {
    const strategy = this.state.coordination.taskDistribution.strategy;
    
    switch (strategy) {
      case 'capability_based':
        for (const [agentId, capabilities] of this.state.coordination.taskDistribution.agentCapabilities) {
          if (capabilities.includes(taskType)) {
            return agentId;
          }
        }
        break;
      
      case 'load_based':
        let bestAgent = null;
        let lowestLoad = Infinity;
        
        for (const [agentId, capabilities] of this.state.coordination.taskDistribution.agentCapabilities) {
          if (capabilities.includes(taskType)) {
            const load = this.state.coordination.loadBalancing.currentLoads.get(agentId) || 0;
            if (load < lowestLoad) {
              lowestLoad = load;
              bestAgent = agentId;
            }
          }
        }
        return bestAgent;
      
      case 'round_robin':
        const availableAgents = Array.from(this.state.coordination.taskDistribution.agentCapabilities.entries())
          .filter(([_, capabilities]) => capabilities.includes(taskType))
          .map(([agentId, _]) => agentId);
        
        if (availableAgents.length === 0) return null;
        
        const currentIndex = this.state.coordination.taskDistribution.currentAgent % availableAgents.length;
        this.state.coordination.taskDistribution.currentAgent++;
        return availableAgents[currentIndex];
      
      default:
        return null;
    }
    
    return null;
  }

  private canHandleTask(agentId: string): boolean {
    if (!this.state.coordination.loadBalancing.enabled) {
      return true;
    }

    const currentLoad = this.state.coordination.loadBalancing.currentLoads.get(agentId) || 0;
    const maxLoad = this.state.coordination.loadBalancing.maxLoadPerAgent;
    
    return currentLoad < maxLoad * this.state.coordination.loadBalancing.loadThreshold;
  }

  private updateAgentLoad(agentId: string, delta: number): void {
    const currentLoad = this.state.coordination.loadBalancing.currentLoads.get(agentId) || 0;
    this.state.coordination.loadBalancing.currentLoads.set(agentId, Math.max(0, currentLoad + delta));
  }

  private async executeAgentTask(agent: any, taskType: string, data: any): Promise<any> {
    // Map task types to agent methods
    const methodMap: Record<string, string> = {
      'generate_playlist': 'generateIntelligentPlaylist',
      'analyze_mood': 'analyzeMoodIntelligently',
      'learn_preferences': 'learnFromFeedback',
      'optimize_recommendations': 'getPersonalizedRecommendations'
    };

    const methodName = methodMap[taskType];
    if (!methodName || typeof agent[methodName] !== 'function') {
      throw new Error(`Agent does not support task type: ${taskType}`);
    }

    return await agent[methodName](data.emoji, data.context);
  }

  private updatePerformanceMetrics(startTime: number, success: boolean): void {
    const responseTime = Date.now() - startTime;
    const metrics = this.state.globalState.performanceMetrics;
    
    metrics.totalRequests++;
    metrics.averageResponseTime = (metrics.averageResponseTime + responseTime) / 2;
    
    if (success) {
      metrics.successRate = (metrics.successRate * (metrics.totalRequests - 1) + 1) / metrics.totalRequests;
    } else {
      metrics.successRate = (metrics.successRate * (metrics.totalRequests - 1)) / metrics.totalRequests;
    }
  }

  private startHeartbeat(): void {
    this.heartbeatInterval = setInterval(() => {
      if (this.isRunning) {
        this.emit('heartbeat', {
          timestamp: new Date(),
          systemStatus: this.getSystemStatus()
        });
      }
    }, 5000);
  }

  private startTaskCoordinator(): void {
    setInterval(() => {
      if (this.isRunning) {
        this.processMessageQueue();
      }
    }, 1000);
  }

  private startConflictResolver(): void {
    setInterval(() => {
      if (this.isRunning) {
        this.resolveConflicts();
      }
    }, 2000);
  }

  private processMessageQueue(): void {
    while (this.state.communication.messageQueue.length > 0) {
      const message = this.state.communication.messageQueue.shift();
      if (message) {
        this.handleMessage(message);
      }
    }
  }

  private handleMessage(message: AgentMessage): void {
    const agent = this.state.agents.get(message.to);
    if (agent && agent.handleMessage) {
      agent.handleMessage(message);
    }
  }

  private resolveConflicts(): void {
    // Simple conflict resolution - can be enhanced
    const conflicts = this.detectConflicts();
    conflicts.forEach(conflict => {
      this.resolveConflict(conflict);
    });
  }

  private detectConflicts(): ConflictRecord[] {
    // Detect conflicts between agents
    // This is a simplified implementation
    return [];
  }

  private resolveConflict(conflict: ConflictRecord): void {
    // Resolve conflicts based on strategy
    const strategy = this.state.coordination.conflictResolution.strategy;
    
    switch (strategy) {
      case 'priority_based':
        // Resolve based on priority
        break;
      case 'first_wins':
        // First agent wins
        break;
      case 'consensus':
        // Require consensus
        break;
      case 'user_choice':
        // Let user decide
        break;
    }
    
    this.state.coordination.conflictResolution.conflictHistory.push(conflict);
  }
}

// Export singleton instance
export const agentManager = new AgentManager();
