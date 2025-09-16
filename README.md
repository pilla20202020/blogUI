Project Setup

Clone the repository

git clone https://github.com/pilla20202020/blogUI
cd blogUI


Install dependencies

npm install
# or if you use yarn
yarn install

Run the development server

npm run dev
# or
yarn dev


Access the application

Open your browser and go to:

http://localhost:5173

Environment Configuration

Rename .env.example to .env (if provided).

Update the API URL to point to your Laravel backend. Example:

VITE_API_URL=http://localhost:8000/api

Scripts
Command	Description
npm run dev	Run the project in development mode
npm run build	Build the project for production
npm run preview	Preview the production build locally
Technologies Used

Vue.js 3 (Composition API)

Pinia for state management

TailwindCSS for styling

Axios for API requests

Laravel backend for API

Contribution

Fork the repository.

Create a new branch (git checkout -b feature/your-feature).

Make your changes.

Commit your changes (git commit -m "Add new feature").

Push to the branch (git push origin feature/your-feature).

Open a Pull Request.

License

MIT License