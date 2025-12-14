# React Component Library with Storybook

This project is a small **React component library** built as part of a front‑end engineer test assignment.  
It includes three reusable UI components — **Input**, **Toast**, and **SidebarMenu** — each documented and demonstrated with Storybook.

---

## 🚀 Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/hannachachacha/component-library
   cd component-library
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

3. **Run Storybook**
   ```bash
   npm run storybook
   ```
   Storybook will start on [http://localhost:6006](http://localhost:6006).

4. **Build the library**
   ```bash
   npm run build
   ```
   This compiles the components into distributable code.

---

## 🧩 Component Overview

### 1️⃣ **Input**
A flexible text field with support for multiple types and optional clear button.
- **Props:**
  - `type`: `"text" | "password" | "number"`
  - `placeholder`: string
  - `clearable`: boolean (shows ✖ button to clear input)
- **Features:**
  - Password toggle visibility
  - Clearable input option
- **Stories:**
  - Text input (with clearable)
  - Password input (with toggle, without clearable)
  - Number input (with clearable)

![text input exmpl](screenshots/image.png)
![password input exmpl](screenshots/image-1.png)
---

### 2️⃣ **Toast**
A lightweight notification component with auto‑dismiss and optional manual close.
- **Props:**
  - `message`: string
  - `type`: `"success" | "error" | "info"`
  - `duration`: number (ms before auto‑dismiss)
  - `closable`: boolean (shows ✖ button)
  - `onClose`: callback when toast closes
- **Features:**
  - Auto‑dismiss after configurable duration
  - Optional manual close button
  - Different styles per `type`
- **Stories:**
  - AutoDismiss (info, 3s)
  - Closable (success, 5s)
  - ErrorToast (error, 4s)

  ![AutoDismiss exmpl](screenshots/image-2.png)
  ![Closable exmpl](screenshots/image-3.png)

---

### 3️⃣ **SidebarMenu**
A slide‑in navigation menu with support for nested items.
- **Props:**
  - `items`: array of `{ label: string, children?: MenuItem[] }`
  - `onClose`: callback when menu closes
- **Features:**
  - Opens/closes with smooth slide animation
  - Overlay click closes menu
  - Nested items (recursive rendering)
  - Clicking a leaf item closes the menu
- **Stories:**
  - OneLevel (Dashboard, Settings)
  - TwoLevel (Products → Phones/Laptops, About → Team/Company)

  ![OneLevel exmpl](screenshots/image-4.png)
  ![TwoLevel exmpl](screenshots/image-5.png)

---

## ✅ Requirements Coverage

- **Input**: text, password (toggle), number; with/without clearable  
- **Toast**: variants for each type; different durations; optional manual close button  
- **SidebarMenu**: renders 1‑level and 2‑level items; open/closed states  
