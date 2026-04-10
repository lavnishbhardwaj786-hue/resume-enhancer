# Resume Enhancer - Job Application Tracker

## How to Run

### Backend
cd backend
npm install
npm run dev

### Frontend
cd frontend
npm install
npm run dev

## Environment Variables

### Backend .env
PORT=5000
MONGO_URI=mongodb://localhost:27017/jobtracker
JWT_SECRET=yoursecretkey
OPENAI_API_KEY=your_key_here

## Decisions
- AI logic kept in service layer separate from routes
- JWT stored in localStorage for persistence
- Optimistic UI updates for drag and drop
