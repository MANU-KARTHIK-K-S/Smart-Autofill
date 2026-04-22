### 🚀 Smart Autofill & Experience Tracker

Smart Autofill & Experience Tracker is a powerful productivity tool designed to eliminate the repetitive task of filling out job applications and web forms. Unlike standard autofill tools, this extension uses semantic matching and framework-safe injection to ensure your data lands exactly where it belongs, every time.

#### ✨ What's This?

Tired of typing your "Job Title" or "Current Company" for the hundredth time? This extension acts as your intelligent data companion.

Key Features:

1. 🧠 Semantic Intelligence: It doesn't just look for exact matches. It understands synonyms. If you save "Job Title," it knows to fill fields labeled "Role," "Headline," or "Position."
2. ⚛️ Modern Framework Support: Built-in triggers for React, Angular, and Vue ensure that internal state management in modern apps is updated correctly—no more "vanishing text" after you click away.
3. 🔄 Dynamic Detection: Uses a MutationObserver to watch the page. If a form appears inside a modal or after a page transition (SPAs), the extension detects it and fills it instantly.
4. 🎨 Visual Feedback: Filled fields are highlighted with a subtle blue border and background, so you can easily verify what was handled for you.

#### ⚙️ How to Config

Setting up your profile takes less than a minute.

1. Open the Extension: Click the extension icon in your Chrome toolbar.

Add Your Data:

2. By default, you'll see "Job Title" and "Company."
3. Enter your specific details in the value boxes.

  Add Custom Fields:

4. Click the "+ Add Custom Field" button for specific data like "LinkedIn URL," "Notice Period," or "Expected Salary."

  >Tip: Use simple keys (e.g., "Salary"). The extension's smart matching will find related fields automatically!

5. Save: Hit the "Save Settings" button. Your data is synced to your Chrome profile and ready to use across any site.

#### 🛠 How to Use

Once configured, the extension works silently in the background.

- Navigate to a Form: Open any job application or contact page.
- Automatic Filling: The extension will scan the page for empty fields. If it finds a match for your saved data, it will fill it within 1 second.
- Identify Filled Fields: Look for the light blue highlight (#f0f8ff). This indicates the Smart Autofill has successfully mapped your data.
- Manual Updates: If you change your info in the popup and click "Save," simply refresh your current tab or wait for the next dynamic update to see the new values applied.

#### 👨‍💻 Installation (Developer Mode)

1. Clone this repository or download the source code.
2. Open Chrome and navigate to chrome://extensions/.
3. Enable "Developer mode" in the top right corner.
4. Click "Load unpacked" and select the folder containing the extension files.

#### 💡 Technical Note

The extension uses a nativeInputValueSetter to bypass React's virtual DOM limitations, ensuring that your inputs are registered by the underlying application state. It also employs a debounce mechanism to ensure high performance even on complex, data-heavy pages.

Built to make the job hunt just a little bit easier. ✌️
