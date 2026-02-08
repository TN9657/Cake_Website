package com.sweetdelights.pastry.dto;

public class CategoryResponse {
    private String name;
    private String icon;

    // Constructors
    public CategoryResponse() {}

    public CategoryResponse(String name, String icon) {
        this.name = name;
        this.icon = icon;
    }

    // Getters and Setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getIcon() { return icon; }
    public void setIcon(String icon) { this.icon = icon; }
}
