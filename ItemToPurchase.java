public class ItemToPurchase {
    private String itemName;
    private String itemDescription;
    private double itemPrice;
    private int itemQuantity;
    
    // Default constructor
    public ItemToPurchase() {
        this.itemName = "none";
        this.itemDescription = "none";
        this.itemPrice = 0.0;
        this.itemQuantity = 0;
    }
    
    // Parameterized constructor
    public ItemToPurchase(String itemName, String itemDescription, double itemPrice, int itemQuantity) {
        this.itemName = itemName;
        this.itemDescription = itemDescription;
        this.itemPrice = itemPrice;
        this.itemQuantity = itemQuantity;
    }
    
    // Setters
    public void setName(String itemName) {
        this.itemName = itemName;
    }
    
    public void setPrice(double itemPrice) {
        this.itemPrice = itemPrice;
    }
    
    public void setQuantity(int itemQuantity) {
        this.itemQuantity = itemQuantity;
    }
    
    public void setDescription(String itemDescription) {
        this.itemDescription = itemDescription;
    }
    
    // Getters
    public String getName() {
        return itemName;
    }
    
    public double getPrice() {
        return itemPrice;
    }
    
    public int getQuantity() {
        return itemQuantity;
    }
    
    public String getDescription() {
        return itemDescription;
    }
    
    // Print item cost
    public void printItemCost() {
        System.out.println(itemName + " " + itemQuantity + " @ $" + (int)itemPrice + " = $" + (int)(itemPrice * itemQuantity));
    }
    
    // Print item description
    public void printItemDescription() {
        System.out.println(itemName + ": " + itemDescription);
    }
}
