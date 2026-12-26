# Franchise Management

Mini fullstack application to manage franchises, branches and product stock.

## Technology Stack

- Backend: C# / ASP.NET Core 8 Web API
- ORM: Entity Framework Core
- Database: SQLite
- API Documentation: Swagger
- Frontend: React + Vite
- Version Control: Git and GitHub

## Requirements

- .NET SDK 8
- Node.js 20 LTS or compatible version
- npm
- Git

## Project Structure

```text
FranchiseManagement/
├── backend/
│   └── FranchiseManagement.Api/
│       ├── Controllers/
│       ├── Data/
│       ├── Models/
│       ├── Properties/
│       ├── Program.cs
│       └── FranchiseManagement.Api.csproj
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Run the Backend

Open a terminal in `backend/FranchiseManagement.Api` and execute:

```bash
dotnet restore
dotnet build
dotnet run --urls http://localhost:5000
```

The API will be available at:

```text
http://localhost:5000
```

Swagger documentation:

```text
http://localhost:5000/swagger
```

### Database and Migrations

The project uses Entity Framework Core with SQLite.

To install the EF Core CLI tool:

```bash
dotnet tool install --global dotnet-ef
```

To create and apply migrations:

```bash
dotnet ef migrations add InitialCreate
dotnet ef database update
```

After modifying the database models, create a new migration:

```bash
dotnet ef migrations add DescribeYourChange
dotnet ef database update
```

## Run the Frontend

Open another terminal in the `frontend` directory and execute:

```bash
npm install
npm run dev
```

Open the URL provided by Vite, normally:

```text
http://localhost:5173
```

## Database Model

The application contains three main entities:

### Franchise

- id
- name

A franchise can have multiple branches.

### Branch

- id
- franchiseId
- name

A branch belongs to one franchise and can have multiple products.

### Product

- id
- branchId
- name
- stock

A product belongs to one branch. Stock cannot be negative.

Deleting a franchise also deletes its associated branches and products.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/franchises` | List all franchises |
| GET | `/api/franchises/{id}` | Get a franchise with branches and products |
| POST | `/api/franchises` | Create a franchise |
| GET | `/api/branches?franchiseId={id}` | List branches |
| POST | `/api/branches` | Create a branch |
| GET | `/api/products?branchId={id}` | List products |
| POST | `/api/products` | Create a product |
| PATCH | `/api/products/{id}/stock` | Update product stock |

## Example Request Bodies

### Create Franchise

```json
{
  "name": "City Pharmacy"
}
```

### Create Branch

```json
{
  "franchiseId": 1,
  "name": "Downtown Branch"
}
```

### Create Product

```json
{
  "branchId": 1,
  "name": "Hand Sanitizer",
  "stock": 25
}
```

### Update Product Stock

```json
{
  "stock": 40
}
```

## Git Workflow

This project follows a feature-branch workflow using Git and GitHub.

### Branches

- `main`: Main integration branch.
- `feature/franchise-management`: Feature development branch.

### Development Workflow

1. Switch to the feature branch:

```bash
git switch feature/franchise-management
```

2. Stage your changes:

```bash
git add .
```

3. Create a descriptive commit:

```bash
git commit -m "feat: improve franchise management"
```

4. Push changes to GitHub:

```bash
git push origin feature/franchise-management
```

5. Create a Pull Request on GitHub from `feature/franchise-management` into `main`.

6. Review the changes and merge the Pull Request after approval.

## Architecture

The application follows a basic fullstack architecture:

- **Frontend:** React with Vite, responsible for the user interface.
- **Backend:** ASP.NET Core Web API, responsible for business logic and HTTP endpoints.
- **Data Access:** Entity Framework Core, responsible for database operations.
- **Database:** SQLite, responsible for persistent data storage.

The frontend communicates with the backend through REST API endpoints.

## Notes

This project was developed as part of a Fullstack Technical Test for managing franchises, branches and product stock.

The application uses .NET 8, React, Entity Framework Core and SQLite.

Run and verify both applications locally before submitting the project.