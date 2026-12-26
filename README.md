# Franchise Management

Mini fullstack application to manage franchises, branches and product stock.

## Technology stack
- Backend: C# / ASP.NET Core 8 Web API
- ORM and database: Entity Framework Core / SQLite
- API documentation: Swagger
- Frontend: React + Vite
- Version control: Git

## Requirements
- .NET SDK 8
- Node.js 20 LTS (or a compatible current LTS version)
- npm
- Git

## Project structure
- `backend/FranchiseManagement.Api`: ASP.NET Core API
- `frontend`: React application

## Run the backend
Open a terminal in `backend/FranchiseManagement.Api` and run:

```bash
dotnet restore
dotnet run --urls http://localhost:5000
```

Create and apply the first EF Core migration from `backend/FranchiseManagement.Api`:

```bash
dotnet tool install --global dotnet-ef
dotnet ef migrations add InitialCreate
dotnet ef database update
```

The API also applies any pending migrations at startup.
Swagger is available at `http://localhost:5000/swagger`.

## Run the frontend
Open a second terminal in `frontend` and run:

```bash
npm install
npm run dev
```

Open the URL shown by Vite (normally `http://localhost:5173`).

## Database model
- Franchise has many Branches.
- Branch has many Products.
- Deleting a franchise deletes its branches and their products.
- Product stock cannot be negative.

The application uses EF Core migrations. After changing entity models, create a new migration and apply it:

```bash
dotnet ef migrations add DescribeYourChange
dotnet ef database update
```

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/franchises` | List franchises |
| GET | `/api/franchises/{id}` | Get a franchise with branches and products |
| POST | `/api/franchises` | Create a franchise |
| GET | `/api/branches?franchiseId={id}` | List branches, optionally filtered |
| POST | `/api/branches` | Create a branch |
| GET | `/api/products?branchId={id}` | List products, optionally filtered |
| POST | `/api/products` | Create a product |
| PATCH | `/api/products/{id}/stock` | Update product stock |

## Example request bodies
Create franchise:
```json
{ "name": "City Pharmacy" }
```

Create branch:
```json
{ "franchiseId": 1, "name": "Downtown Branch" }
```

Create product:
```json
{ "branchId": 1, "name": "Hand Sanitizer", "stock": 25 }
```

Update stock:
```json
{ "stock": 40 }
```

## Git workflow
Create the public GitHub repository, then run:

```bash
git init
git add .
git commit -m "chore: initialize franchise management project"
git branch -M main
git push -u origin main
git checkout -b feature/franchise-module
```

Make a change on the feature branch and commit it:

```bash
git add .
git commit -m "feat: implement franchise management modules"
git push -u origin feature/franchise-module
```

Then open GitHub, create a Pull Request from `feature/franchise-module` into `main`, describe the changes, and merge it after reviewing.

## Notes
This is a junior technical-test starter implementation. Run and verify both applications locally before submitting. Add EF Core migrations if the evaluator specifically expects migration-based database setup.
