
# ✈️ Flight Booking System

A backend-driven Flight Booking System built using Node.js, Express.js, and MongoDB. The application provides APIs for managing flights, handling bookings, and organizing flight-related operations through a modular backend architecture.

## 🚀 Features

- **Flight Management:** APIs to manage and retrieve flight information.
- **Booking Management:** Handle flight booking operations.
- **Database Integration:** Store and manage application data using MongoDB.
- **RESTful APIs:** Structured API endpoints using Express.js.
- **Modular Architecture:** Organized codebase with feature-based modules.
- **File Uploads:** Support for handling file uploads.

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Backend:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Package Manager:** npm

## 📁 Project Structure

```text
Flight-booking/
│
├── src/
│   └── features/
│       ├── [feature modules]
│       └── ...
│
├── uploads/
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/mridulgupta13/Flight-booking.git
```

### 2. Navigate to the project directory

```bash
cd Flight-booking
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

Add any other environment variables required by your application.

### 5. Start the application

```bash
node server.js
```

The server will start on the configured port.

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| PORT | Server port |
| MONGO_URI | MongoDB connection string |

## 📌 API Documentation

API endpoints and request formats can be documented here.

## 👨‍💻 Author

**Mridul Gupta**

- GitHub: [mridulgupta13](https://github.com/mridulgupta13)
- LinkedIn: [Mridul Gupta](https://www.linkedin.com/in/mridul-gupta-28a55222b/)

---

⭐ If you find this project useful, consider giving it a star!
