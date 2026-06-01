import os
import re

def fix_auth_service():
    path = "backend/src/main/java/com/project/service/AuthService.java"
    with open(path, "r") as f: content = f.read()
    content = content.replace("return AuthResponse.builder()\n                .token(jwtToken)\n                .role(user.getRole().name())\n                .build();", "return new AuthResponse(jwtToken, user.getRole().name());")
    with open(path, "w") as f: f.write(content)

def fix_product_service():
    path = "backend/src/main/java/com/project/service/ProductService.java"
    with open(path, "r") as f: content = f.read()
    
    content = content.replace("""        return PagedResponse.<ProductResponse>builder()
                .content(content)
                .pageNo(products.getNumber())
                .pageSize(products.getSize())
                .totalElements(products.getTotalElements())
                .totalPages(products.getTotalPages())
                .last(products.isLast())
                .build();""", """        return new PagedResponse<>(content, products.getNumber(), products.getSize(), products.getTotalElements(), products.getTotalPages(), products.isLast());""")

    content = content.replace("""        Product product = Product.builder()
                .name(productRequest.getName())
                .description(productRequest.getDescription())
                .price(productRequest.getPrice())
                .quantity(productRequest.getQuantity())
                .build();""", """        Product product = new Product();
        product.setName(productRequest.getName());
        product.setDescription(productRequest.getDescription());
        product.setPrice(productRequest.getPrice());
        product.setQuantity(productRequest.getQuantity());""")

    content = content.replace("""        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .quantity(product.getQuantity())
                .createdAt(product.getCreatedAt())
                .build();""", """        return new ProductResponse(product.getId(), product.getName(), product.getDescription(), product.getPrice(), product.getQuantity(), product.getCreatedAt());""")
    
    with open(path, "w") as f: f.write(content)

def fix_global_exception_handler():
    path = "backend/src/main/java/com/project/exception/GlobalExceptionHandler.java"
    with open(path, "r") as f: content = f.read()
    content = re.sub(r'ErrorResponse\.builder\(\)\s*\.timestamp\((.*?)\)\s*\.message\((.*?)\)\s*\.status\((.*?)\)\s*\.build\(\)', r'new ErrorResponse(\1, \2, \3)', content)
    with open(path, "w") as f: f.write(content)

fix_auth_service()
fix_product_service()
fix_global_exception_handler()
print("Services and Exception Handler fixed")
