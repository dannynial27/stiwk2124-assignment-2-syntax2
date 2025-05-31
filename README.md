[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/RMQHTMK7)
## Requirements for Assignment #2
[Read the instruction](https://github.com/STIWK2124-A242/class-activity-stiwk2124/blob/main/Assignment-2.md)

## WhatsApp Group

[Join WhatsApp Group](https://chat.whatsapp.com/Jo1tFcRylPiKKuvdmfthuh)

## Group Info:
1. Matric Number & Name & Photo & Phone Number
1. Mention who the leader is.
1. Other related info (if any)

|    |                          NAME                            |           MATRIC NUMBER          |              MEMBER DESCRIPTION | PHONE NUMBER          | PICTURE           |
| -- | -------------------------------------------------------- | -------------------------------- | ------------------------------ | --------------------- | ----------------- |
| 1. | <div align="center">KU HAZWAN BIN KU IZHAM</div>      | <div align="center">289889</div> | <div align="center">MEMBER</div> | <div align="center">(+60) 19 - 8442357</div> | <div align="center"><img src="https://github.com/user-attachments/assets/d04db7fe-e7dd-4228-bb19-3ac3ad2394c5" alt="KU HAZWAN BIN KU IZHAM (289889)" width="100px"></div> |
| 2. | <div align="center">NILAM MUHAMMAD AZRILLUQMAN BIN JAAFAR</div>      | <div align="center">296015</div> | <div align="center">MEMBER</div> | <div align="center">(+60) 19 -7273725</div> | <div align="center"><img src="https://github.com/user-attachments/assets/79e487f0-2638-4d94-8a0f-6a65a3e761dc" alt="NILAM MUHAMMAD AZRILLUQMAN BIN JAAFAR (296015)" width="100px"></div> |
| 3. | <div align="center">HANA CAROLINA ISMAIL</div>      | <div align="center">289843</div> | <div align="center">MEMBER</div> | <div align="center">(+60) 11 - 37971062</div> | <div align="center"><img src="https://github.com/user-attachments/assets/bed8b5c1-45c0-4d49-a6c5-657b8174c5db" alt="HANA CAROLINA ISMAIL (289843)" width="100px"></div> 
| 4. | <div align="center">ISKANDAR AZIMAN BIN SAIPUL AZWAN</div>      | <div align="center">284425</div> | <div align="center">MEMBER</div> | <div align="center">(+60) 17-9503627</div> | <div align="center"><img src="https://github.com/user-attachments/assets/5561bd75-6693-49ce-a5c4-03fae002d8da"  alt="ISKANDAR AZIMAN BIN SAIPUL AZWAN (284425)" width="100px"></div> |
| 5. | <div align="center">LIM JUN WEI</div>      | <div align="center">293142</div> | <div align="center">MEMBER</div> | <div align="center">(+60) 10 - 709 3853</div> | <div align="center"><img src="https://github.com/user-attachments/assets/b42499b1-c04f-462b-a3f6-cac57ec04a7c" alt="LIM JUN WEI ()" width="100px"></div> |
| 6. | <div align="center">MUHAMMAD DANIAL BIN MOHD FARIS</div> | <div align="center">294692</div> | <div align="center">LEADER</div> | <div align="center">(+60) 12 - 451 6452</div> | <div align="center"><img src="https://github.com/user-attachments/assets/13415d47-f128-427e-842d-fc8b3a27a858" alt="MUHAMMAD DANIAL BIN MOHD FARIS (294692)" width="100px"></div> |
| 7. | <div align="center">SHARWIN A/L PARAMESWARAN</div>       | <div align="center">295026</div> | <div align="center">MEMBER</div> | <div align="center">(+60) 12 - 647 1786</div> | <div align="center"><img src="https://github.com/user-attachments/assets/8ef08b3b-4ea3-4b53-88fb-fcddd9eb182a" alt="SHARWIN A/L PARAMESWARAN (295026)" width="100px"></div> |

## Title of your application (a unique title)
```
QurbaMart : E-commerce Platform for Qurba Food Industries
```
## Abstract (in 300 words)
   1. Background

      Qurba Food Industries, established in 2007 and incorporated as Qurba Food Manufacturing Sdn. Bhd. in 2011, operates in Jitra, Kedah, producing beverages, snacks, and desserts. While the backend system (QurbaMart) has been developed using Spring Boot to provide        RESTful APIs, the company still lacked a user-facing platform. To fully transition into e-commerce and better serve customers, a responsive and interactive frontend application is essential.
      
   2. Problem Statement (from article)
      
      Despite a functioning backend, the absence of a web-based frontend limits the usability of QurbaMart’s system. Without an interface to manage products, categories, or perform transactions, staff and customers face operational bottlenecks. Manual input through         tools like Postman is impractical for daily use. A user-friendly Angular frontend is needed to interact with the existing APIs and complete the e-commerce system.
   
   3. Main objective
      
      To develop a responsive Angular-based frontend for QurbaMart that consumes the Spring Boot REST APIs, allowing efficient product and category management, while offering an intuitive user experience suitable for both admin and potential end-users.
      
   4. Methodology
      
      Angular CLI was used to scaffold the application, with components created for product listing, addition, editing, deletion, and category viewing. Angular services consumed REST endpoints (/api/products, /api/categories). Angular Router managed navigation across       views. Angular Material was integrated for UI consistency and responsiveness. All interactions were tested in-browser, ensuring real-time updates and smooth user flows.
      
   5. Result
       
       The frontend application successfully connects to QurbaMart’s backend, enabling full CRUD operations for products and category selection via dynamic dropdowns. Features include a card-based product listing, confirmation dialogs for deletions, and form                 validation for product inputs. The app is mobile-friendly and visually appealing.
      
   6. Conclusion
       
       The Angular frontend completes the digital transformation of Qurba Food Industries’ e-commerce platform. It provides a modern, scalable, and efficient interface for daily operations, laying the groundwork for future features like authentication and online             ordering.

## Link for Docker Image
```
https://hub.docker.com/r/edison0208/food-ecommerce-frontend
```

## Instructions on how to run the Docker.

## API Endpoints Documentation

### 🔹 **Users**

#### List of Endpoints

| Method | Endpoint            | Description             |
|--------|---------------------|-------------------------|
| GET    | /api/users          | Get all users           |
| GET    | /api/users/{id}     | Get user by ID          |
| POST   | /api/users          | Create new user         |
| PUT    | /api/users/{id}     | Update existing user    |
| DELETE | /api/users/{id}     | Delete user by ID       |

#### cURL Commands

| Action                        | cURL Command                                                                                      |
|------------------------------|----------------------------------------------------------------------------------------------------|
| Get All Users (GET)          | `curl http://localhost:8080/api/users`                                                             |
| Get User by ID (GET)         | `curl http://localhost:8080/api/users/{user id}`                                                   |
| Create New User (POST)       | `curl -X POST http://localhost:8080/api/users -H "Content-Type: application/json" -d "{\"name\":\"{user name}\",\"email\":\"{user email}\",\"password\":\"{user password}\",\"roleId\":{role id}}` |
| Update User by ID (PUT)      | `curl -X PUT http://localhost:8080/api/users/{user id} -H "Content-Type: application/json" -d "{\"name\":\"{updated name}\",\"email\":\"{updated email}\",\"password\":\"{updated password}\",\"roleId\":{updated role id}}` |
| Delete User by ID (DELETE)   | `curl -X DELETE http://localhost:8080/api/users/{user id}`                                         |

#### Placeholders

- `{user id}`: ID of the user
- `{user name}`, `{user email}`, `{user password}`: User credentials
- `{role id}`: ID from the roles table

#### Sample Commands

**Get All Users (GET) :**

```
curl http://localhost:8080/api/users
```

**Get User by ID (GET) :**

```
curl http://localhost:8080/api/users/1
```

**Create New User (POST) :**

```
curl -X POST http://localhost:8080/api/users -H "Content-Type: application/json" -d "{\"name\":\"Jane Doe\",\"email\":\"jane@example.com\",\"password\":\"secure123\",\"roleId\":3}"
```

**Update User by ID (PUT) :**

```
curl -X PUT http://localhost:8080/api/users/1 -H "Content-Type: application/json" -d "{\"name\":\"Updated Name\",\"email\":\"updated@example.com\",\"password\":\"newpass\",\"roleId\":2}"
```

**Delete User by ID (DELETE) :**

```
curl -X DELETE http://localhost:8080/api/users/1
```

---

### 🔹 **Roles**

#### List of Endpoints

| Method | Endpoint            | Description             |
|--------|---------------------|-------------------------|
| GET    | /api/roles          | Get all roles           |
| GET    | /api/roles/{id}     | Get role by ID          |
| POST   | /api/roles          | Create new role         |
| PUT    | /api/roles/{id}     | Update existing role    |
| DELETE | /api/roles/{id}     | Delete role by ID       |

#### cURL Commands

| Action                        | cURL Command                                                                                      |
|------------------------------|----------------------------------------------------------------------------------------------------|
| Get All Roles (GET)          | `curl http://localhost:8080/api/roles`                                                             |
| Get Role by ID (GET)         | `curl http://localhost:8080/api/roles/{role id}`                                                   |
| Create New Role (POST)       | `curl -X POST http://localhost:8080/api/roles -H "Content-Type: application/json" -d "{\"name\":\"{role name}\",\"description\":\"{role description}\"}"` |
| Update Role by ID (PUT)      | `curl -X PUT http://localhost:8080/api/roles/{role id} -H "Content-Type: application/json" -d "{\"name\":\"{updated name}\",\"description\":\"{updated description}\"}"` |
| Delete Role by ID (DELETE)   | `curl -X DELETE http://localhost:8080/api/roles/{role id}`                                         |

#### Placeholders

- `{role id}`: ID of the role
- `{role name}`: Name of the role (e.g., ADMIN)
- `{role description}`: Description for the role

#### Sample Commands

**Get All Roles (GET) :**

```
curl http://localhost:8080/api/roles
```

**Get Role by ID (GET) :**

```
curl http://localhost:8080/api/roles/1
```

**Create New Role (POST) :**

```
curl -X POST http://localhost:8080/api/roles -H "Content-Type: application/json" -d "{\"name\":\"TEST_ROLE\",\"description\":\"A test role\"}"
```

**Update Role by ID (PUT) :**

```
curl -X PUT http://localhost:8080/api/roles/1 -H "Content-Type: application/json" -d "{\"name\":\"UPDATED_ROLE\",\"description\":\"Updated role description\"}"
```

**Delete Role by ID (DELETE) :**

```
curl -X DELETE http://localhost:8080/api/roles/1
```

---

### 🔹 **Categories**

#### List of Endpoints

| Method | Endpoint              | Description                |
|--------|-----------------------|----------------------------|
| GET    | /api/categories       | Get all categories         |
| GET    | /api/categories/{id}  | Get category by ID         |
| POST   | /api/categories       | Create new category        |
| PUT    | /api/categories/{id}  | Update existing category   |
| DELETE | /api/categories/{id}  | Delete category by ID      |

#### cURL Commands

| Action                             | cURL Command                                                                                      |
|------------------------------------|----------------------------------------------------------------------------------------------------|
| Get All Categories (GET)           | `curl http://localhost:8080/api/categories`                                                        |
| Get Category by ID (GET)           | `curl http://localhost:8080/api/categories/{category id}`                                          |
| Create New Category (POST)         | `curl -X POST http://localhost:8080/api/categories -H "Content-Type: application/json" -d "{\"name\":\"{category name}\",\"description\":\"{category description}\"}"` |
| Update Category by ID (PUT)        | `curl -X PUT http://localhost:8080/api/categories/{category id} -H "Content-Type: application/json" -d "{\"name\":\"{updated name}\",\"description\":\"{updated description}\"}"` |
| Delete Category by ID (DELETE)     | `curl -X DELETE http://localhost:8080/api/categories/{category id}`                               |

#### Placeholders

- `{category id}`: ID of the category
- `{category name}`, `{category description}`: Category details

#### Sample Commands

**Get All Categories (GET) :**

```
curl http://localhost:8080/api/categories
```

**Get Category by ID (GET) :**

```
curl http://localhost:8080/api/categories/1
```

**Create New Category (POST) :**

```
curl -X POST http://localhost:8080/api/categories -H "Content-Type: application/json" -d "{\"name\": \"Books\", \"description\": \"Books and literature\", \"products\": [{\"name\": \"Novel\", \"description\": \"Bestselling fiction novel\", \"price\": 14.99, \"stockQuantity\": 200, \"imageUrl\": \"novel.jpg\"}]}"
```

**Update Category by ID (PUT) :**

```
curl -X PUT http://localhost:8080/api/categories/3 -H "Content-Type: application/json" -d "{\"id\": 3, \"name\": \"Home & Kitchen\", \"description\": \"Updated home appliances and kitchenware\", \"products\": []}"
```

**Delete Category by ID (DELETE) :**

```
curl -X DELETE http://localhost:8080/api/categories/1
```

---

### 🔹 **Products**

#### List of Endpoints

| Method | Endpoint             | Description             |
|--------|----------------------|-------------------------|
| GET    | /api/products        | Get all products        |
| GET    | /api/products/{id}   | Get product by ID       |
| POST   | /api/products        | Create new product      |
| PUT    | /api/products/{id}   | Update existing product |
| DELETE | /api/products/{id}   | Delete product by ID    |

#### cURL Commands

| Action                            | cURL Command                                                                                           |
|-----------------------------------|---------------------------------------------------------------------------------------------------------|
| Get All Products (GET)            | `curl http://localhost:8080/api/products`                                                               |
| Get Product by ID (GET)           | `curl http://localhost:8080/api/products/{product id}`                                                  |
| Create New Product (POST)         | `curl -X POST http://localhost:8080/api/products -H "Content-Type: application/json" -d "{\"name\":\"{product name}\",\"description\":\"{product description}\",\"price\":{product price},\"stockQuantity\":{stock},\"imageUrl\":\"{image url}\",\"categoryId\":{category id}}` |
| Update Product by ID (PUT)        | `curl -X PUT http://localhost:8080/api/products/{product id} -H "Content-Type: application/json" -d "{\"name\":\"{updated name}\",\"description\":\"{updated description}\",\"price\":{updated price},\"stockQuantity\":{updated stock},\"imageUrl\":\"{updated image url}\",\"categoryId\":{updated category id}}` |
| Delete Product by ID (DELETE)     | `curl -X DELETE http://localhost:8080/api/products/{product id}`                                        |

#### Placeholders

- `{product id}`, `{product name}`, `{product description}`
- `{price}`, `{stock}`, `{image url}`, `{category id}`

#### Sample Commands

**Get All Products (GET) :**

```
curl http://localhost:8080/api/products
```

**Get Product by ID (GET) :**

```
curl http://localhost:8080/api/products/1
```

**Create New Product (POST) :**

```
curl -X POST http://localhost:8080/api/products -H "Content-Type: application/json" -d "{\"name\":\"Book A\",\"description\":\"Fiction novel\",\"price\":29.99,\"stockQuantity\":25,\"imageUrl\":\"book.jpg\",\"categoryId\":1}"
```

**Update Product by ID (PUT) :**

```
curl -X PUT http://localhost:8080/api/products/1 -H "Content-Type: application/json" -d "{\"name\":\"Updated Product\",\"description\":\"Updated description\",\"price\":49.99,\"stockQuantity\":40,\"imageUrl\":\"updated.jpg\",\"categoryId\":2}"
```

**Delete Product by ID (DELETE) :**
```
curl -X DELETE http://localhost:8080/api/products/1
```


## Link for the YouTube Presentation
```
https://youtu.be/zpgCkdBOFk0?si=TaXJPzK8-IREO7Bu
```

## Result/Output (Screenshot of the output)
Home Page
![image](https://github.com/user-attachments/assets/f199091d-5be3-4acc-9ff0-6e818018739e)

Product List Page
![image](https://github.com/user-attachments/assets/67a82313-39b0-467b-837b-013ad162d2c0)
![image](https://github.com/user-attachments/assets/ed4d9586-8293-423e-a513-a8beb571d375)


Add Product Page
![image](https://github.com/user-attachments/assets/c380fca4-e9e2-400f-8422-bcfe3e746835)

Category List Page
![image](https://github.com/user-attachments/assets/9379ed1e-dae2-47f6-875a-05c1e5bf9984)

Add Category Page
![image](https://github.com/user-attachments/assets/0eaa8c89-1f7a-4887-a573-4e985ec46114)

## References (Not less than 10)

1. Dutonde, P. D., Mamidwar, S. S., Korvate, M. S., Bafna, S., & Shirbhate, D. D. (2022). Website developmemt technologies: A review. Int. J. Res. Appl. Sci. Eng. Technol, 10(1), 359-366. https://d1wqtxts1xzle7.cloudfront.net/78949753/Website_Development_Technologies-libre.pdf?1642410104=&response-content-disposition=inline%3B+filename%3DWebsite_Developmemt_Technologies_A_Revie.pdf&Expires=1748712737&Signature=fjFpVNgXzSLVN~9WyvUtSvTLyHQGKEArJxSvWvpCYx0pDW2ahYA5Y5kEsl1ftu0SdBlmrGUKEtUjWIj1LJ~B~RfrLUA-5TymnKjqtH3rSJcdSOYw0ttyH1wnNS8BeTa0gB7Vd~-GWZPSXeqgV9hySYpqc2t-e~fJQVZ68vt8H~ptEsQFpaEYE8Rw2BOCqjyNTRMsJQ1He7nLlLrNXxVRN77s60E8wjY7b74Gw7C~MMuDMGO2ShojI4C973hZxPDGEUtU3dbLbfY-dVg~uwNDJhDEMuuaNP8qftV9cHCqy4uK3-awda5id~El0jO6erNFfTJWocbXbpwVn66yGgQquw__&Key-Pair-Id=APKAJLOHF5GGSLRBV4ZA
2. W3C. (2023). Web content accessibility guidelines (WCAG) 2.2. World Wide Web Consortium. https://www.w3.org/TR/WCAG22/
3. Johnson, L. (2023). Optimizing web performance with lazy loading. Web.dev. https://web.dev/articles/lazy-loading/
4. de Amorim, G. C., & Canedo, E. D. (2025). Micro-Frontend Architecture in Software Development: A Systematic Mapping Study. https://www.scitepress.org/Papers/2025/131958/131958.pdf
5. Kuparinen, S. (2023). Improving web performance by optimizing cascading style sheets (CSS): literature review and empirical findings. Helsinki University Library, 1(2). https://helda.helsinki.fi/server/api/core/bitstreams/694695cf-1bdf-4432-b255-f68d6bdb4b76/content
6. Batoon, J. A., & Calizon, J. M. (2025). Comparative Review for the Edges among JS Frameworks: Angular vs React in Web Application Development. International Journal of Multidisciplinary: Applied Business and Education Research, 6(5), 2386-2400. https://www.ijmaberjournal.org/index.php/ijmaber/article/view/2369/1389
7. Ekpobimi, H. O., Kandekere, R. C., & Fasanmade, A. A. (2024). Conceptual framework for enhancing front-end web performance: Strategies and best practices. Global Journal of Advanced Research and Reviews, 2(1), 099-107. https://gsjournals.com/gjarr/sites/default/files/GJARR-2024-0032.pdf
8. Vatsa, H., Verma, H., Pathak, M., & Dixit, S. K. (2024). OPTIMIZING WEB PERFORMANCE: A REVIEW OF CURRENT TECHNIQUES. https://ijaconline.com/wp-content/uploads/2024/07/S.-K-Dixit-NCASCE-3.0-17.pdf
9. Kodali, N. (2024). Tailwind CSS Integration in Angular: A Technical Overview. International Journal of Innovative Research in Science Engineering and Technology, 13(16652), 10-15680. https://www.researchgate.net/profile/Nikhil-Kodali-2/publication/384940494_Tailwind_CSS_Integration_in_Angular_A_Technical_Overview/links/670f5200a1a8fb46747d46ee/Tailwind-CSS-Integration-in-Angular-A-Technical-Overview.pdf
10. Cincovic, J., Delcev, S., & Draskovic, D. (2019). Architecture of web applications based on Angular Framework: A Case Study. methodology, 7(7), 254-259. https://www.eventiotic.com/eventiotic/files/Papers/URL/df6b5054-816e-4bee-b983-663fb87be2cd.pdf
11. Sultan, M. (2017, November). Angular and the trending frameworks of mobile and web-based platform technologies: A comparative analysis. In Proc. Future Technologies Conference (pp. 928-936). https://mohamed-sultan.com/paper/128_Paper_264-Angular_and_the_Trending_Frameworks_of_Mobile.pdf
12. Bhaskar, A., & Manjunath, A. E. (2020). An interpretation and anatomization of angular: A google web framework. International Research Journal of Engineering and Technology (IRJET), 7(05), 7613-7619. https://d1wqtxts1xzle7.cloudfront.net/64617493/IRJET-V7I51471-libre.pdf?1602068206=&response-content-disposition=inline%3B+filename%3DIRJET_An_Interpretation_and_Anatomizatio.pdf&Expires=1748713850&Signature=UkEZf2nvUG5saKTPzH99uVnbO~gik9nOj9gkdDI-p5v9MAkJQS1yutJVsNAOLQtSOPI00NbvtYooNiLCtBAiXCdatGm208FfINpDxMojvLAf4Awwb1bZj~PdKknQYvFPa4W0T~nqjK-73qt2wYkqrpYVyQt3Q7znyKvSeq0~PZceOhdTVeXY0Y9kow5fnVR-zfaRDhbiMLbrMx7zvbcTHfSxSrVFazlKJPBW3LnjEz6LCR8X04xs3qdhLH~sKTo6Rvb8gy0SifGMz7iAD2NL6fn9lbR5FNW4-02wXwkRqjdHyHfd-~cL4Q1F0FuFtwgHrwvXycLZKCZNG9zkojrvmw__&Key-Pair-Id=APKAJLOHF5GGSLRBV4ZA
    
# Food E-commerce Frontend

This is the frontend application for the Food E-commerce system built with Angular. 

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- Angular CLI (v15 or higher)
- Docker (for containerization)

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
ng serve
```

3. Build the application:
```bash
ng build
```

4. Run tests:
```bash
ng test
```

## Docker Instructions

1. Make sure pc have docker-compose.yml file
2. Open docker desktop
3. Open terminal and navigate to folder include of docker-compose.yml
   
4.Build the Docker image:
```bash
docker pull edison0208/food-ecommerce-frontend:latest
```
5. Run the image:
```bash
docker-compose up -d
```
6. Search localhost:4200 on website for frontend #no need to open backend manually, already configure in docker-compose.yml, make sure docker-compose yml for backend also available
7. Stop the image:
```bash
docker-compose down
```

## Features

- Product listing with grid/card layout
- Add new products
- Edit existing products
- Delete products
- Category management
- Responsive design
- Search and filter functionality

## Project Structure

```
food-ecommerce-frontend/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── nav-menu/
│   │   │   ├── product-list/
│   │   │   ├── product-form/
|   |   |   ├── category-form/
│   │   │   └── category-list/
|   |   ├── home/
|   |   |   ├── home.component.css
|   |   |   ├── home.component.html
|   |   |   └── home.component.ts
│   │   ├── models/
│   │   │   ├── product.model.ts
│   │   │   └── category.model.ts
│   │   ├── services/
│   │   │   ├── product.service.ts
│   │   │   └── category.service.ts
│   │   ├── app-routing.module.ts
│   │   └── app.module.ts
├── README.md
├── package.json
└── angular.json
```

## API Integration

The application integrates with the following REST API endpoints:

- GET /api/products - List all products
- POST /api/products - Create new product
- PUT /api/products/{id} - Update product
- DELETE /api/products/{id} - Delete product
- GET /api/categories - List all categories

