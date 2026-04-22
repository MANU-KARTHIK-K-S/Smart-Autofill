// Helper to safely update React/Angular/Vue inputs
function setReactInputValue(inputElement, value) {
    if (!inputElement || !value || inputElement.value === value) return;
    
    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        'value'
    ).set;
    
    nativeInputValueSetter.call(inputElement, value);
    
    // Dispatch events to trigger frontend frameworks
    inputElement.dispatchEvent(new Event('input', { bubbles: true }));
    inputElement.dispatchEvent(new Event('change', { bubbles: true }));

    // Optional: Add a visual indicator that the extension filled this
    inputElement.style.backgroundColor = '#f0f8ff'; 
    inputElement.style.border = '1px solid #2887eb';
}

// Built-in synonym dictionary for semantic matching
const synonymDictionary = {
    'job title': ['job title', 'role', 'present role', 'current role', 'job role', 'position', 'headline', 'title'],
    'company': ['company', 'organization', 'employer', 'workplace', 'company name'],
    'phone': ['phone', 'contact number', 'mobile', 'cell', 'telephone'],
    'email': ['email', 'e-mail', 'mail address']
};

// Extracts identifying text from an input to determine what it's asking for
function getInputIdentity(input) {
    let identityText = [
        input.name,
        input.id,
        input.placeholder,
        input.getAttribute('aria-label')
    ].join(' ').toLowerCase();

    // Try to find a related label tag
    if (input.id) {
        const label = document.querySelector(`label[for="${input.id}"]`);
        if (label) identityText += ' ' + label.innerText.toLowerCase();
    }
    
    // Look at parent wrappers (often labels wrap inputs)
    if (input.parentElement && input.parentElement.tagName === 'LABEL') {
        identityText += ' ' + input.parentElement.innerText.toLowerCase();
    }

    return identityText;
}

// Matches extracted inputs against user's saved profile data
function attemptSmartFill(profileData) {
    const inputs = document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], textarea');
    
    inputs.forEach(input => {
        if (input.value) return; // Skip if already filled manually

        const identity = getInputIdentity(input);
        
        profileData.forEach(field => {
            const savedKey = field.key.toLowerCase();
            const savedValue = field.value;
            if (!savedValue) return;

            // 1. Check if the saved key matches our known synonym dictionary
            let matchFound = false;
            let synonyms = synonymDictionary[savedKey] || [savedKey]; 

            // 2. Check if any synonym exists in the input's identity text
            for (let synonym of synonyms) {
                if (identity.includes(synonym)) {
                    matchFound = true;
                    break;
                }
            }

            // 3. If no dictionary match, fallback to direct sub-string match (Custom Fields)
            if (!matchFound && identity.includes(savedKey)) {
                matchFound = true;
            }

            if (matchFound) {
                setReactInputValue(input, savedValue);
            }
        });
    });
}

function initObserver() {
    chrome.storage.sync.get(['profileData'], (data) => {
        if (!data.profileData || data.profileData.length === 0) return;

        // Use a debounce so we don't crash the browser checking every minor DOM change
        let timeout;
        const observer = new MutationObserver(() => {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                attemptSmartFill(data.profileData);
            }, 800); // Wait 800ms after the page stops changing to run
        });

        observer.observe(document.body, { childList: true, subtree: true });

        // Initial run on load
        setTimeout(() => attemptSmartFill(data.profileData), 1000);
    });
}

initObserver();