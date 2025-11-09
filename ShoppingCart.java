import java.util.ArrayList;

public class ShoppingCart {
    private String customerName;
    private String currentDate;
    private ArrayList<ItemToPurchase> cartItems;
    
    // Default constructor
    public ShoppingCart() {
        this.customerName = "none";
        this.currentDate = "January 1, 2016";
        this.cartItems = new ArrayList<ItemToPurchase>();
    }
    
    // Parameterized constructor
    public ShoppingCart(String customerName, String currentDate) {
        this.customerName = customerName;
        this.currentDate = currentDate;
        this.cartItems = new ArrayList<ItemToPurchase>();
    }
    
    // Getters
    public String getCustomerName() {
        return customerName;
    }
    
    public String getDate() {
        return currentDate;
    }
    
    // Add item to cart
    public void addItem(ItemToPurchase item) {
        cartItems.add(item);
    }
    
    // Remove item from cart
    public void removeItem(String itemName) {
        boolean found = false;
        for (int i = 0; i < cartItems.size(); i++) {
            if (cartItems.get(i).getName().equals(itemName)) {
                cartItems.remove(i);
                found = true;
                break;
            }
        }
        if (!found) {
            System.out.println("Item not found in cart. Nothing removed.");
        }
    }
    
    // Modify item in cart
    public void modifyItem(ItemToPurchase item) {
        boolean found = false;
        for (int i = 0; i < cartItems.size(); i++) {
            if (cartItems.get(i).getName().equals(item.getName())) {
                found = true;
                // Only modify if the values are not default
                if (!item.getDescription().equals("none")) {
                    cartItems.get(i).setDescription(item.getDescription());
                }
                if (item.getPrice() != 0.0) {
                    cartItems.get(i).setPrice(item.getPrice());
                }
                if (item.getQuantity() != 0) {
                    cartItems.get(i).setQuantity(item.getQuantity());
                }
                break;
            }
        }
        if (!found) {
            System.out.println("Item not found in cart. Nothing modified.");
        }
    }
    
    // Get number of items in cart
    public int getNumItemsInCart() {
        int total = 0;
        for (ItemToPurchase item : cartItems) {
            total += item.getQuantity();
        }
        return total;
    }
    
    // Get cost of cart
    public int getCostOfCart() {
        int total = 0;
        for (ItemToPurchase item : cartItems) {
            total += (int)(item.getPrice() * item.getQuantity());
        }
        return total;
    }
    
    // Print total
    public void printTotal() {
        System.out.println(customerName + "'s Shopping Cart - " + currentDate);
        System.out.println("Number of Items: " + getNumItemsInCart());
        System.out.println();
        
        if (cartItems.isEmpty()) {
            System.out.println("SHOPPING CART IS EMPTY");
        } else {
            for (ItemToPurchase item : cartItems) {
                item.printItemCost();
            }
        }
        
        System.out.println();
        System.out.println("Total: $" + getCostOfCart());
    }
    
    // Print descriptions
    public void printDescriptions() {
        System.out.println(customerName + "'s Shopping Cart - " + currentDate);
        System.out.println();
        System.out.println("Item Descriptions");
        
        if (cartItems.isEmpty()) {
            System.out.println("SHOPPING CART IS EMPTY");
        } else {
            for (ItemToPurchase item : cartItems) {
                item.printItemDescription();
            }
        }
    }
}
