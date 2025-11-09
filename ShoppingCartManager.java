import java.util.Scanner;

public class ShoppingCartManager {
    
    // Print menu
    public static void printMenu() {
        System.out.println("MENU");
        System.out.println("a - Add item to cart");
        System.out.println("d - Remove item from cart");
        System.out.println("c - Change item quantity");
        System.out.println("i - Output items' descriptions");
        System.out.println("o - Output shopping cart");
        System.out.println("q - Quit");
        System.out.println();
        System.out.print("Choose an option: ");
    }
    
    // Execute menu option
    public static void executeMenu(char option, ShoppingCart cart, Scanner scnr) {
        switch (option) {
            case 'a':
                System.out.println("ADD ITEM TO CART");
                System.out.print("Enter the item name: ");
                String name = scnr.nextLine();
                System.out.print("Enter the item description: ");
                String description = scnr.nextLine();
                System.out.print("Enter the item price: ");
                double price = scnr.nextDouble();
                System.out.print("Enter the item quantity: ");
                int quantity = scnr.nextInt();
                scnr.nextLine(); // Consume newline
                
                ItemToPurchase newItem = new ItemToPurchase(name, description, price, quantity);
                cart.addItem(newItem);
                System.out.println();
                break;
                
            case 'd':
                System.out.println("REMOVE ITEM FROM CART");
                System.out.print("Enter name of item to remove: ");
                String itemToRemove = scnr.nextLine();
                cart.removeItem(itemToRemove);
                System.out.println();
                break;
                
            case 'c':
                System.out.println("CHANGE ITEM QUANTITY");
                System.out.print("Enter the item name: ");
                String itemToModify = scnr.nextLine();
                System.out.print("Enter the new quantity: ");
                int newQuantity = scnr.nextInt();
                scnr.nextLine(); // Consume newline
                
                ItemToPurchase modItem = new ItemToPurchase();
                modItem.setName(itemToModify);
                modItem.setQuantity(newQuantity);
                cart.modifyItem(modItem);
                System.out.println();
                break;
                
            case 'i':
                System.out.println("OUTPUT ITEMS' DESCRIPTIONS");
                cart.printDescriptions();
                System.out.println();
                break;
                
            case 'o':
                System.out.println("OUTPUT SHOPPING CART");
                cart.printTotal();
                System.out.println();
                break;
        }
    }
    
    public static void main(String[] args) {
        Scanner scnr = new Scanner(System.in);
        
        // Get customer name and date
        System.out.print("Enter customer's name: ");
        String customerName = scnr.nextLine();
        System.out.print("Enter today's date: ");
        String todayDate = scnr.nextLine();
        System.out.println();
        
        System.out.println("Customer name: " + customerName);
        System.out.println("Today's date: " + todayDate);
        System.out.println();
        
        // Create shopping cart
        ShoppingCart cart = new ShoppingCart(customerName, todayDate);
        
        // Menu loop
        char option = ' ';
        while (option != 'q') {
            printMenu();
            String input = scnr.nextLine();
            
            if (input.length() > 0) {
                option = input.charAt(0);
                
                if (option == 'q') {
                    break;
                } else if (option == 'a' || option == 'd' || option == 'c' || option == 'i' || option == 'o') {
                    executeMenu(option, cart, scnr);
                } else {
                    System.out.println("Invalid option. Try again.");
                    System.out.println();
                }
            }
        }
    }
}
