# 🚀 BeenBeauty প্রজেক্ট সেটআপ গাইড (অন্য পিসিতে ট্রান্সফার করার নিয়ম)

এই গাইডটি আপনাকে সাহায্য করবে কিভাবে **BeenBeauty** প্রজেক্টটি অন্য একটি পিসিতে নিয়ে রান করবেন।

---

## 📦 ১. প্রয়োজনীয় সফটওয়্যার (Prerequisites)
নতুন পিসিতে নিচের সফটওয়্যারগুলো ইন্সটল করা থাকতে হবে:

1.  **XAMPP** (PHP এবং MySQL ডাটাবেসের জন্য) - [Download XAMPP](https://www.apachefriends.org/download.html)
2.  **Node.js** (Frontend চালানোর জন্য) - [Download Node.js](https://nodejs.org/)
3.  **VS Code** (কোড এডিটর) - [Download VS Code](https://code.visualstudio.com/)
4.  **Git** (অপশনাল, ভার্সন কন্ট্রোলের জন্য)

---

## 📂 ২. প্রজেক্ট ট্রান্সফার করা
আপনার বর্তমান পিসি থেকে পুরো `BeenBeauty` ফোল্ডারটি কপি করে পেনড্রাইভ বা গুগল ড্রাইভের মাধ্যমে নতুন পিসিতে নিয়ে যান।

> **টিপস:** `node_modules` ফোল্ডারটি কপি না করাই ভালো, কারণ এটি অনেক বড় হয়। নতুন পিসিতে `npm install` কমান্ড দিলে এটি আবার তৈরি হয়ে যাবে।

---

## 🗄️ ৩. ডাটাবেস সেটআপ (Database Setup)
1.  **XAMPP Control Panel** ওপেন করুন এবং `Apache` ও `MySQL` স্টার্ট করুন।
2.  ব্রাউজারে গিয়ে `http://localhost/phpmyadmin` এ যান।
3.  `New` তে ক্লিক করে `beauty_parlour` নামে একটি নতুন ডাটাবেস তৈরি করুন।
4.  `beauty_parlour` ডাটাবেসটি সিলেক্ট করে `Import` ট্যাবে যান।
5.  `Choose File` এ ক্লিক করে প্রজেক্ট ফোল্ডারের `backend/database.sql` ফাইলটি সিলেক্ট করুন এবং নিচে `Import` বাটনে ক্লিক করুন।
    *   অথবা, আপনি চাইলে কমান্ড লাইনে `php backend/seed.php` চালিয়েও ডাটাবেস তৈরি করতে পারেন (যদি কনফিগারেশন ঠিক থাকে)।

---

## ⚙️ ৪. ব্যাকএন্ড কনফিগারেশন (Backend Config)
`backend/db_connect.php` ফাইলটি চেক করুন। সাধারণত XAMPP এর ডিফল্ট সেটিংসে এটি ঠিক থাকে, তবে প্রয়োজন হলে পরিবর্তন করুন:

```php
$host = 'localhost';
$db_name = 'beauty_parlour';
$username = 'root'; // ডিফল্ট ইউজারনেম
$password = '';     // ডিফল্ট পাসওয়ার্ড ফাঁকা থাকে
```

---

## 🖥️ ৫. প্রজেক্ট রান করা (Running the Project)

প্রজেক্টটি রান করার জন্য **VS Code** ব্যবহার করা সবচেয়ে সহজ।

### পদ্ধতি ১: VS Code অটোমেশন (সহজ উপায়)
1.  VS Code এ `BeenBeauty` ফোল্ডারটি ওপেন করুন।
2.  কীবোর্ডে `Ctrl + Shift + B` চাপুন।
3.  `Start All` সিলেক্ট করুন।
    *   এটি অটোমেটিক্যালি ব্যাকএন্ড (`localhost:8000`) এবং ফ্রন্টএন্ড (`localhost:5173`) চালু করে দিবে।

### পদ্ধতি ২: ম্যানুয়াল কমান্ড (Terminal দিয়ে)
যদি VS Code টাস্ক কাজ না করে, তবে দুটি আলাদা টার্মিনালে নিচের কমান্ডগুলো দিন:

**টার্মিনাল ১ (Backend):**
```bash
php -S localhost:8000 -t backend
```

**টার্মিনাল ২ (Frontend):**
```bash
cd frontend
npm install  # (শুধুমাত্র প্রথমবার)
npm run dev
```

---

## ✅ ৬. সব ঠিক আছে কিনা চেক করুন
ব্রাউজারে `http://localhost:5173` (বা টার্মিনালে যে লিংক দেখাবে) তে যান।

*   **লগিন ক্রেডেনশিয়াল (Admin):**
    *   Email: `admin@beauty.com`
    *   Password: `password`

---

## 🛠️ সমস্যা সমাধান (Troubleshooting)
*   **Database Error:** নিশ্চিত করুন XAMPP এর MySQL চালু আছে এবং `db_connect.php` তে পাসওয়ার্ড সঠিক আছে।
*   **Port already in use:** যদি দেখেন পোর্ট 8000 বা 5173 বিজি, তবে আগের টার্মিনালগুলো বন্ধ করে আবার ট্রাই করুন।
