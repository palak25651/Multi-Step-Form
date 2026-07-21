# 📝 Multi-Step Form

A responsive **React-based Multi-Step Form** built using **React + Vite**. The application guides users through multiple form steps with validation, stores data in Local Storage, and displays a review page before submission.

## 🚀 Features

- ✅ Three-step form flow
- ✅ Personal Information
- ✅ Contact Information
- ✅ Review & Submit page
- ✅ Form validation before moving to the next step
- ✅ Local Storage support (data persists after page refresh)
- ✅ Centralized state management using React Hooks
- ✅ Responsive and modern UI
- ✅ Progress indicator
- ✅ Success message after form submission

---

## 🛠️ Tech Stack

- React
- Vite
- JavaScript (ES6+)
- CSS3
- HTML5

---

## 📂 Project Structure

```
src/
├── components/
│   ├── Step1.jsx
│   ├── Step2.jsx
│   └── Review.jsx
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

---

## 📋 Form Flow

### Step 1 – Personal Information
- Full Name
- Email Address

### Step 2 – Contact Information
- Phone Number
- City

### Step 3 – Review & Submit
- Review entered information
- Go back to edit details
- Submit form successfully

---

## ✔️ Validation

The application validates user input before allowing navigation to the next step.

### Step 1
- Name is required
- Valid email address required

### Step 2
- Phone number must contain exactly 10 digits
- City is required

---

## 💾 Local Storage

Form data is automatically saved to Local Storage.

Benefits:
- Prevents data loss on page refresh
- Automatically restores previous inputs
- Clears stored data after successful submission

---

## 🎨 UI Highlights

- Gradient background
- Modern card layout
- Responsive design
- Interactive progress indicator
- Styled buttons with hover effects
- Clean review section

---

## ▶️ Getting Started

### Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/Multi-Step-Form.git
```

### Navigate into the project

```bash
cd Multi-Step-Form
```

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open the URL displayed in your terminal (usually http://localhost:5173).

---

## 📸 Screenshots

You can add screenshots of:
- Step 1
- Step 2
- Review Page
- Success Page

---

## 🔮 Future Improvements

- Dark Mode
- Animated transitions
- Progress percentage
- Form reset option
- Backend integration
- Database storage
- Authentication
- TypeScript support

---

## 👩‍💻 Author

**Palak Pandey**

GitHub: https://github.com/palak25651


## 📄 Acknowledgement

This project was submitted as part of the technical evaluation conducted by **Autokryx Technologies** for the **INSIDE Technical Architecture Cohort**.

All project requirements and specifications were implemented for educational and evaluation purposes only. The project remains the original work of the author and is intended solely to demonstrate frontend development skills using React.

---

## 📄 License

This project is created for educational and internship evaluation purposes.
