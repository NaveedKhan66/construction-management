# Construction Project Expense Management System

This is a full-stack web application for managing construction project expenses.

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   Node.js (for local development)
-   npm (for local development)
-   Docker and Docker Compose (for containerized deployment)
-   PostgreSQL (for local development, or Docker will handle it)

### Installing

1.  **Clone the repository**

    ```bash
    git clone https://github.com/your-username/construction-management.git
    cd construction-management
    ```
    *(Note: Replace `https://github.com/your-username/construction-management.git` with the actual repository URL if it's hosted.)*

2.  **Backend Setup (Local Development):**

    -   Navigate to the `backend` directory:
        ```bash
        cd backend
        ```
    -   Install the dependencies:
        ```bash
        npm install
        ```
    -   Create a `.env` file in the `backend` directory and add the following environment variables:
        ```
        DATABASE_URL="postgresql://user:password@localhost:5432/mydatabase?schema=public"
        JWT_SECRET="your-super-secret-key-that-is-at-least-32-characters-long"
        ```
        *(Note: Replace `user`, `password`, and `mydatabase` with your PostgreSQL credentials. Ensure `JWT_SECRET` is a strong, random string.)*
    -   Run the database migrations:
        ```bash
        npx prisma migrate dev
        ```

3.  **Frontend Setup (Local Development):**

    -   Navigate to the `frontend` directory:
        ```bash
        cd ../frontend
        ```
    -   Install the dependencies:
        ```bash
        npm install
        ```

### Running the Application (Local Development):

1.  **Start the Backend Server**

    -   In the `backend` directory, run:
        ```bash
        npm start
        ```
    -   The backend server will be running on `http://localhost:5000`.

2.  **Start the Frontend Development Server**

    -   In the `frontend` directory, run:
        ```bash
        npm start
        ```
    -   The frontend development server will be running on `http://localhost:3000`.

3.  **Access the Application:**

    -   Open your browser and navigate to `http://localhost:3000`.

### Running the Application (Dockerized Deployment):

1.  Ensure Docker and Docker Compose are installed.
2.  Create a `.env` file in the **root** of the project (same level as `docker-compose.yml`) and add the following environment variables:
    ```
    DATABASE_URL="postgresql://user:password@db:5432/mydatabase?schema=public"
    JWT_SECRET="your-super-secret-key-that-is-at-least-32-characters-long"
    ```
    *(Note: For Docker, the `DATABASE_URL` host should be `db` as defined in `docker-compose.yml`. Replace `user`, `password`, and `mydatabase` with your desired PostgreSQL credentials. Ensure `JWT_SECRET` is a strong, random string.)*
3.  From the root of the project, run:
    ```bash
    docker-compose build
    docker-compose up
    ```
4.  The application will be accessible at `http://localhost:3000`.