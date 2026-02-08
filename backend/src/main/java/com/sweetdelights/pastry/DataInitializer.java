package com.sweetdelights.pastry;

import com.sweetdelights.pastry.model.Product;
import com.sweetdelights.pastry.model.User;
import com.sweetdelights.pastry.repository.ProductRepository;
import com.sweetdelights.pastry.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {
        // Initialize default users if database is empty
        if (userRepository.count() == 0) {
            User owner = new User();
            owner.setName("Owner");
            owner.setEmail("owner@sweetdelights.com");
            owner.setPassword("owner123");
            owner.setRole("owner");
            userRepository.save(owner);

            User customer = new User();
            customer.setName("John Doe");
            customer.setEmail("customer@example.com");
            customer.setPassword("customer123");
            customer.setRole("customer");
            userRepository.save(customer);
        }

        // Initialize default products if database is empty
        if (productRepository.count() == 0) {
            Product cake = new Product();
            cake.setName("Chocolate Cake");
            cake.setPrice(1420.00);
            cake.setCategory("Cakes");
            cake.setDescription("Made with Ice-cream and chocolate");
            cake.setKeywords(Arrays.asList("Chocolate Cake", "Cake", "Testy and sweet"));
            cake.setStock(22);
            cake.setImage("🍰");
            productRepository.save(cake);

            Product donut = new Product();
            donut.setName("Donat");
            donut.setPrice(140.00);
            donut.setCategory("Pastries");
            donut.setDescription("Sweet glazed donut");
            donut.setKeywords(Arrays.asList("Donat", "Sweet", "Soft"));
            donut.setStock(140);
            donut.setImage("🍩");
            productRepository.save(donut);

            Product cookies = new Product();
            cookies.setName("Chocolate Chip Cookies");
            cookies.setPrice(89.00);
            cookies.setCategory("Cookies");
            cookies.setDescription("Crunchy cookies with chocolate chips");
            cookies.setKeywords(Arrays.asList("Cookies", "Chocolate", "Crunchy"));
            cookies.setStock(200);
            cookies.setImage("🍪");
            productRepository.save(cookies);

            Product croissant = new Product();
            croissant.setName("Croissant");
            croissant.setPrice(120.00);
            croissant.setCategory("Rolls");
            croissant.setDescription("Fresh butter croissant");
            croissant.setKeywords(Arrays.asList("Croissant", "Fresh", "Premium"));
            croissant.setStock(50);
            croissant.setImage("🥐");
            productRepository.save(croissant);

            Product espresso = new Product();
            espresso.setName("Espresso");
            espresso.setPrice(65.00);
            espresso.setCategory("Drinks");
            espresso.setDescription("Strong Italian espresso");
            espresso.setKeywords(Arrays.asList("Coffee", "Premium", "Fresh"));
            espresso.setStock(100);
            espresso.setImage("☕");
            productRepository.save(espresso);

            Product cupcake = new Product();
            cupcake.setName("Strawberry Cupcake");
            cupcake.setPrice(95.00);
            cupcake.setCategory("Pastries");
            cupcake.setDescription("Sweet cupcake with strawberry frosting");
            cupcake.setKeywords(Arrays.asList("Cupcake", "Sweet", "Soft"));
            cupcake.setStock(75);
            cupcake.setImage("🧁");
            productRepository.save(cupcake);
        }
    }
}
