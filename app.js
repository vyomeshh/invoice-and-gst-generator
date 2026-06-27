/**
 * ==========================================================================
 * INVOIFY — SMART INVOICE & GST STUDIO (Vanilla JavaScript)
 * Built by Vyomesh Mishra for Digital Heroes Trial Task
 * ==========================================================================
 */

// Default State Model
const SAMPLE_STATE = {
    meta: {
        invNumber: "INV-2026-001",
        invDate: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
        currency: "INR",
        taxMode: "CGST_SGST"
    },
    sender: {
        name: "Vyomesh Mishra Tech Studio",
        gst: "09AAAAA0000A1Z5",
        email: "mishravyomesh14@gmail.com",
        phone: "+91 7651950803",
        address: "Tech Zone 4, Greater Noida, UP 201310, India",
        logoUrl: ""
    },
    client: {
        name: "Digital Heroes Co.",
        gst: "27AAACD1234F1Z8",
        email: "contact@digitalheroesco.com",
        phone: "+91 9876543210",
        address: "Innovation Hub, Bandra West, Mumbai 400050, India"
    },
    items: [
        { id: "item_1", desc: "AI Software Engineering & Web Studio Build", hsn: "998314", qty: 1, rate: 45000, tax: 18 },
        { id: "item_2", desc: "Modern UI/UX Design System & Glassmorphic Components", hsn: "998315", qty: 1, rate: 25000, tax: 18 },
        { id: "item_3", desc: "Vercel & GitHub CI/CD Deployment Setup", hsn: "998319", qty: 2, rate: 5000, tax: 18 }
    ],
    extras: {
        discount: 5000,
        shipping: 0
    },
    notes: {
        bankDetails: "Bank Name: HDFC Bank\nAccount No: 50100234567890 • IFSC: HDFC0001234\nUPI ID: mishravyomesh14@okhdfcbank",
        upiId: "mishravyomesh14@okhdfcbank",
        terms: "1. Payment is due within 15 days of invoice date.\n2. Please mention Invoice Number in bank transfer notes.\n3. Thank you for partnering with Digital Heroes!"
    }
};

let currentState = JSON.parse(JSON.stringify(SAMPLE_STATE));

// DOM Cache
const DOM = {
    // Controls
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    paletteBtns: document.querySelectorAll('.palette-btn'),
    loadSampleBtn: document.getElementById('loadSampleBtn'),
    resetFormBtn: document.getElementById('resetFormBtn'),
    addItemBtn: document.getElementById('addItemBtn'),
    copyShareUrlBtn: document.getElementById('copyShareUrlBtn'),
    downloadPdfBtn: document.getElementById('downloadPdfBtn'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toastMessage'),

    // Form Meta
    invNumber: document.getElementById('invNumber'),
    invDate: document.getElementById('invDate'),
    dueDate: document.getElementById('dueDate'),
    currencySelect: document.getElementById('currencySelect'),
    taxTypeSelect: document.getElementById('taxTypeSelect'),

    // Form Sender
    senderName: document.getElementById('senderName'),
    senderGst: document.getElementById('senderGst'),
    senderEmail: document.getElementById('senderEmail'),
    senderPhone: document.getElementById('senderPhone'),
    senderAddress: document.getElementById('senderAddress'),
    senderLogoUrl: document.getElementById('senderLogoUrl'),
    senderLogoFile: document.getElementById('senderLogoFile'),

    // Form Client
    clientName: document.getElementById('clientName'),
    clientGst: document.getElementById('clientGst'),
    clientEmail: document.getElementById('clientEmail'),
    clientPhone: document.getElementById('clientPhone'),
    clientAddress: document.getElementById('clientAddress'),

    // Items Container
    itemsContainer: document.getElementById('itemsContainer'),

    // Form Extras & Notes
    discountInput: document.getElementById('discountInput'),
    shippingInput: document.getElementById('shippingInput'),
    bankDetails: document.getElementById('bankDetails'),
    termsNotes: document.getElementById('termsNotes'),
    upiIdInput: document.getElementById('upiIdInput'),

    // Preview Elements
    prevLogo: document.getElementById('prevLogo'),
    prevSenderNameDefault: document.getElementById('prevSenderNameDefault'),
    prevInvNum: document.getElementById('prevInvNum'),
    prevInvDate: document.getElementById('prevInvDate'),
    prevDueDate: document.getElementById('prevDueDate'),
    prevSenderName: document.getElementById('prevSenderName'),
    prevSenderAddress: document.getElementById('prevSenderAddress'),
    prevSenderContact: document.getElementById('prevSenderContact'),
    prevSenderGst: document.getElementById('prevSenderGst'),
    prevClientName: document.getElementById('prevClientName'),
    prevClientAddress: document.getElementById('prevClientAddress'),
    prevClientContact: document.getElementById('prevClientContact'),
    prevClientGst: document.getElementById('prevClientGst'),
    prevItemsTbody: document.getElementById('prevItemsTbody'),
    prevBankDetails: document.getElementById('prevBankDetails'),
    prevSubtotal: document.getElementById('prevSubtotal'),
    prevCgstRow: document.getElementById('prevCgstRow'),
    prevCgstAmt: document.getElementById('prevCgstAmt'),
    prevSgstRow: document.getElementById('prevSgstRow'),
    prevSgstAmt: document.getElementById('prevSgstAmt'),
    prevIgstRow: document.getElementById('prevIgstRow'),
    prevIgstAmt: document.getElementById('prevIgstAmt'),
    prevDiscountRow: document.getElementById('prevDiscountRow'),
    prevDiscountAmt: document.getElementById('prevDiscountAmt'),
    prevShippingRow: document.getElementById('prevShippingRow'),
    prevShippingAmt: document.getElementById('prevShippingAmt'),
    prevGrandTotal: document.getElementById('prevGrandTotal'),
    prevWords: document.getElementById('prevWords'),
    prevTerms: document.getElementById('prevTerms'),
    prevSignName: document.getElementById('prevSignName'),
    prevQrBox: document.getElementById('prevQrBox'),
    prevQrImg: document.getElementById('prevQrImg'),
    prevQrId: document.getElementById('prevQrId'),
    prevTaxTableBox: document.getElementById('prevTaxTableBox'),
    prevTaxTbody: document.getElementById('prevTaxTbody')
};

// Currency Symbols & Formatting
const CURRENCY_SYMBOLS = { INR: "₹", USD: "$", EUR: "€", GBP: "£" };

const INDIAN_STATES = {
    "01": "Jammu & Kashmir", "02": "Himachal Pradesh", "03": "Punjab", "04": "Chandigarh",
    "05": "Uttarakhand", "06": "Haryana", "07": "Delhi", "08": "Rajasthan",
    "09": "Uttar Pradesh", "10": "Bihar", "11": "Sikkim", "12": "Arunachal Pradesh",
    "13": "Nagaland", "14": "Manipur", "15": "Mizoram", "16": "Tripura",
    "17": "Meghalaya", "18": "Assam", "19": "West Bengal", "20": "Jharkhand",
    "21": "Odisha", "22": "Chhattisgarh", "23": "Madhya Pradesh", "24": "Gujarat",
    "25": "Daman & Diu", "26": "Dadra & Nagar Haveli", "27": "Maharashtra", "29": "Karnataka",
    "30": "Goa", "31": "Lakshadweep", "32": "Kerala", "33": "Tamil Nadu",
    "34": "Puducherry", "35": "Andaman & Nicobar Islands", "36": "Telangana", "37": "Andhra Pradesh",
    "38": "Ladakh"
};

const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/i;

function validateGstAndGetState(gstin) {
    if (!gstin) return null;
    const clean = gstin.trim().toUpperCase();
    if (clean.length >= 2) {
        const prefix = clean.substring(0, 2);
        const stateName = INDIAN_STATES[prefix];
        const isValidFormat = GSTIN_REGEX.test(clean);
        return { stateCode: prefix, stateName: stateName || "Unknown State", isValid: isValidFormat };
    }
    return null;
}

function updateGstBadge(badgeId, info) {
    let badge = document.getElementById(badgeId);
    if (!badge) return;
    if (!info) {
        badge.innerHTML = "";
        badge.className = "gst-badge hidden";
        return;
    }
    badge.classList.remove('hidden');
    if (info.isValid) {
        badge.className = "gst-badge badge-valid";
        badge.innerHTML = `<i data-lucide="check-circle" class="icon-xs"></i> ${info.stateName}`;
    } else {
        badge.className = "gst-badge badge-info";
        badge.innerHTML = `${info.stateName}`;
    }
    if (window.lucide) lucide.createIcons();
}

function checkAndAutoDetectGstMode() {
    const sGst = currentState.sender.gst;
    const cGst = currentState.client.gst;
    
    const sInfo = validateGstAndGetState(sGst);
    const cInfo = validateGstAndGetState(cGst);
    
    updateGstBadge('senderGstBadge', sInfo);
    updateGstBadge('clientGstBadge', cInfo);

    if (sInfo && cInfo && sInfo.stateName !== "Unknown State" && cInfo.stateName !== "Unknown State") {
        if (sInfo.stateCode === cInfo.stateCode) {
            if (currentState.meta.taxMode !== "CGST_SGST" && currentState.meta.taxMode !== "NONE") {
                currentState.meta.taxMode = "CGST_SGST";
                if (DOM.taxTypeSelect) DOM.taxTypeSelect.value = "CGST_SGST";
                showToast(`Auto-detected Intra-state GST (${sInfo.stateName}): CGST + SGST applied`);
            }
        } else {
            if (currentState.meta.taxMode !== "IGST" && currentState.meta.taxMode !== "NONE") {
                currentState.meta.taxMode = "IGST";
                if (DOM.taxTypeSelect) DOM.taxTypeSelect.value = "IGST";
                showToast(`Auto-detected Inter-state GST (${sInfo.stateName} to ${cInfo.stateName}): IGST applied`);
            }
        }
    }
}

function getSymbol() {
    return CURRENCY_SYMBOLS[currentState.meta.currency] || "₹";
}

function formatCurrency(num) {
    const sym = getSymbol();
    const val = Number(num) || 0;
    if (currentState.meta.currency === "INR") {
        return sym + val.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    return sym + val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatDate(dateStr) {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

/* ==========================================================================
   INITIALIZATION & EVENT LISTENERS
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initTheme();
    loadFromUrlOrSample();
    bindEvents();
});

function bindEvents() {
    // Theme & Palette
    DOM.themeToggleBtn.addEventListener('click', toggleTheme);
    DOM.paletteBtns.forEach(btn => {
        btn.addEventListener('click', () => setAccentColor(btn.dataset.color));
    });

    // Quick Actions
    DOM.loadSampleBtn.addEventListener('click', () => {
        currentState = JSON.parse(JSON.stringify(SAMPLE_STATE));
        populateFormFromState();
        showToast("Demo invoice loaded!");
    });

    DOM.resetFormBtn.addEventListener('click', () => {
        if (confirm("Reset form and clear all invoice data?")) {
            currentState.items = [{ id: "item_" + Date.now(), desc: "", hsn: "", qty: 1, rate: 0, tax: 18 }];
            currentState.extras.discount = 0;
            currentState.extras.shipping = 0;
            populateFormFromState();
            showToast("Form cleared.");
        }
    });

    DOM.addItemBtn.addEventListener('click', () => {
        currentState.items.push({
            id: "item_" + Date.now(),
            desc: "",
            hsn: "",
            qty: 1,
            rate: 0,
            tax: 18
        });
        renderItemsForm();
        updatePreview();
    });

    // File / Logo Upload
    DOM.senderLogoFile.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                currentState.sender.logoUrl = event.target.result;
                DOM.senderLogoUrl.value = event.target.result;
                updatePreview();
            };
            reader.readAsDataURL(file);
        }
    });

    // Live Inputs Binding
    const inputsToWatch = [
        'invNumber', 'invDate', 'dueDate', 'currencySelect', 'taxTypeSelect',
        'senderName', 'senderGst', 'senderEmail', 'senderPhone', 'senderAddress', 'senderLogoUrl',
        'clientName', 'clientGst', 'clientEmail', 'clientPhone', 'clientAddress',
        'discountInput', 'shippingInput', 'bankDetails', 'termsNotes', 'upiIdInput'
    ];

    inputsToWatch.forEach(id => {
        if (DOM[id]) {
            DOM[id].addEventListener('input', syncFormToState);
        }
    });

    // Share & Print Actions
    DOM.copyShareUrlBtn.addEventListener('click', shareInvoiceUrl);
    DOM.downloadPdfBtn.addEventListener('click', () => {
        window.print();
    });
}

/* ==========================================================================
   STATE & FORM SYNCHRONIZATION
   ========================================================================== */
function syncFormToState() {
    currentState.meta.invNumber = DOM.invNumber.value;
    currentState.meta.invDate = DOM.invDate.value;
    currentState.meta.dueDate = DOM.dueDate.value;
    currentState.meta.currency = DOM.currencySelect.value;
    currentState.meta.taxMode = DOM.taxTypeSelect.value;

    currentState.sender.name = DOM.senderName.value;
    currentState.sender.gst = DOM.senderGst.value;
    currentState.sender.email = DOM.senderEmail.value;
    currentState.sender.phone = DOM.senderPhone.value;
    currentState.sender.address = DOM.senderAddress.value;
    currentState.sender.logoUrl = DOM.senderLogoUrl.value;

    currentState.client.name = DOM.clientName.value;
    currentState.client.gst = DOM.clientGst.value;
    currentState.client.email = DOM.clientEmail.value;
    currentState.client.phone = DOM.clientPhone.value;
    currentState.client.address = DOM.clientAddress.value;

    currentState.extras.discount = Number(DOM.discountInput.value) || 0;
    currentState.extras.shipping = Number(DOM.shippingInput.value) || 0;

    currentState.notes.bankDetails = DOM.bankDetails.value;
    currentState.notes.terms = DOM.termsNotes.value;
    if (DOM.upiIdInput) currentState.notes.upiId = DOM.upiIdInput.value;

    checkAndAutoDetectGstMode();

    // Update currency prefixes
    document.querySelectorAll('.currency-prefix').forEach(el => el.textContent = getSymbol());

    updatePreview();
    saveStateToHashSilently();
}

function populateFormFromState() {
    DOM.invNumber.value = currentState.meta.invNumber || "";
    DOM.invDate.value = currentState.meta.invDate || "";
    DOM.dueDate.value = currentState.meta.dueDate || "";
    DOM.currencySelect.value = currentState.meta.currency || "INR";
    DOM.taxTypeSelect.value = currentState.meta.taxMode || "CGST_SGST";

    DOM.senderName.value = currentState.sender.name || "";
    DOM.senderGst.value = currentState.sender.gst || "";
    DOM.senderEmail.value = currentState.sender.email || "";
    DOM.senderPhone.value = currentState.sender.phone || "";
    DOM.senderAddress.value = currentState.sender.address || "";
    DOM.senderLogoUrl.value = currentState.sender.logoUrl || "";

    DOM.clientName.value = currentState.client.name || "";
    DOM.clientGst.value = currentState.client.gst || "";
    DOM.clientEmail.value = currentState.client.email || "";
    DOM.clientPhone.value = currentState.client.phone || "";
    DOM.clientAddress.value = currentState.client.address || "";

    DOM.discountInput.value = currentState.extras.discount || 0;
    DOM.shippingInput.value = currentState.extras.shipping || 0;

    DOM.bankDetails.value = currentState.notes.bankDetails || "";
    DOM.termsNotes.value = currentState.notes.terms || "";
    if (DOM.upiIdInput) DOM.upiIdInput.value = currentState.notes.upiId || "";

    checkAndAutoDetectGstMode();

    document.querySelectorAll('.currency-prefix').forEach(el => el.textContent = getSymbol());

    renderItemsForm();
    updatePreview();
}

/* ==========================================================================
   DYNAMIC LINE ITEMS EDITOR FORM
   ========================================================================== */
function renderItemsForm() {
    DOM.itemsContainer.innerHTML = "";

    currentState.items.forEach((item, index) => {
        const row = document.createElement('div');
        row.className = "item-row";
        row.innerHTML = `
            <div class="form-group">
                ${index === 0 ? '<label>Description</label>' : ''}
                <input type="text" class="input item-desc" data-idx="${index}" placeholder="Item description" value="${escapeHtml(item.desc)}">
            </div>
            <div class="form-group">
                ${index === 0 ? '<label>HSN/SAC</label>' : ''}
                <input type="text" class="input item-hsn" list="hsnList" data-idx="${index}" placeholder="Code" value="${escapeHtml(item.hsn)}">
            </div>
            <div class="form-group">
                ${index === 0 ? '<label>Qty</label>' : ''}
                <input type="number" class="input item-qty" data-idx="${index}" min="1" value="${item.qty}">
            </div>
            <div class="form-group">
                ${index === 0 ? '<label>Rate</label>' : ''}
                <input type="number" class="input item-rate" data-idx="${index}" min="0" step="0.01" value="${item.rate}">
            </div>
            <div class="form-group">
                ${index === 0 ? '<label>GST %</label>' : ''}
                <select class="input item-tax" data-idx="${index}">
                    <option value="0" ${item.tax == 0 ? 'selected' : ''}>0%</option>
                    <option value="5" ${item.tax == 5 ? 'selected' : ''}>5%</option>
                    <option value="12" ${item.tax == 12 ? 'selected' : ''}>12%</option>
                    <option value="18" ${item.tax == 18 ? 'selected' : ''}>18%</option>
                    <option value="28" ${item.tax == 28 ? 'selected' : ''}>28%</option>
                </select>
            </div>
            <div class="form-group" style="${index === 0 ? 'margin-top: 20px;' : ''}">
                <button type="button" class="btn btn-danger-ghost remove-item-btn" data-idx="${index}" title="Remove Item">
                    <i data-lucide="trash-2" class="icon-sm"></i>
                </button>
            </div>
        `;

        DOM.itemsContainer.appendChild(row);
    });

    lucide.createIcons();

    // Bind item inputs
    DOM.itemsContainer.querySelectorAll('input, select').forEach(input => {
        input.addEventListener('input', (e) => {
            const idx = e.target.dataset.idx;
            if (e.target.classList.contains('item-desc')) currentState.items[idx].desc = e.target.value;
            if (e.target.classList.contains('item-hsn')) currentState.items[idx].hsn = e.target.value;
            if (e.target.classList.contains('item-qty')) currentState.items[idx].qty = Number(e.target.value) || 0;
            if (e.target.classList.contains('item-rate')) currentState.items[idx].rate = Number(e.target.value) || 0;
            if (e.target.classList.contains('item-tax')) currentState.items[idx].tax = Number(e.target.value) || 0;
            updatePreview();
            saveStateToHashSilently();
        });
    });

    DOM.itemsContainer.querySelectorAll('.remove-item-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = e.currentTarget.dataset.idx;
            if (currentState.items.length > 1) {
                currentState.items.splice(idx, 1);
                renderItemsForm();
                updatePreview();
            } else {
                showToast("Invoice must have at least one item.");
            }
        });
    });
}

/* ==========================================================================
   LIVE PREVIEW RENDERING & CALCULATIONS
   ========================================================================== */
function updatePreview() {
    // 1. Meta
    DOM.prevInvNum.textContent = currentState.meta.invNumber ? `#${currentState.meta.invNumber}` : "-";
    DOM.prevInvDate.textContent = formatDate(currentState.meta.invDate);
    DOM.prevDueDate.textContent = formatDate(currentState.meta.dueDate);

    // 2. Sender
    const sName = currentState.sender.name || "Your Company";
    DOM.prevSenderName.textContent = sName;
    DOM.prevSignName.textContent = sName;
    DOM.prevSenderNameDefault.textContent = sName;

    DOM.prevSenderAddress.textContent = currentState.sender.address || "-";
    const contactParts = [currentState.sender.email, currentState.sender.phone].filter(Boolean);
    DOM.prevSenderContact.textContent = contactParts.join(" • ") || "-";
    DOM.prevSenderGst.textContent = currentState.sender.gst ? `GSTIN: ${currentState.sender.gst}` : "";

    if (currentState.sender.logoUrl) {
        DOM.prevLogo.src = currentState.sender.logoUrl;
        DOM.prevLogo.classList.remove('hidden');
        DOM.prevSenderNameDefault.classList.add('hidden');
    } else {
        DOM.prevLogo.classList.add('hidden');
        DOM.prevSenderNameDefault.classList.remove('hidden');
    }

    // 3. Client
    DOM.prevClientName.textContent = currentState.client.name || "Client Name";
    DOM.prevClientAddress.textContent = currentState.client.address || "-";
    const cContactParts = [currentState.client.email, currentState.client.phone].filter(Boolean);
    DOM.prevClientContact.textContent = cContactParts.join(" • ") || "-";
    DOM.prevClientGst.textContent = currentState.client.gst ? `GSTIN: ${currentState.client.gst}` : "";

    // 4. Line Items Table & Totals Calculation
    DOM.prevItemsTbody.innerHTML = "";
    let subtotal = 0;
    let totalTax = 0;

    currentState.items.forEach(item => {
        const itemAmt = item.qty * item.rate;
        const itemTax = (itemAmt * item.tax) / 100;
        subtotal += itemAmt;
        totalTax += itemTax;

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="td-desc">
                <strong>${escapeHtml(item.desc || "Item")}</strong>
            </td>
            <td class="td-hsn text-muted">${escapeHtml(item.hsn || "-")}</td>
            <td class="td-qty">${item.qty}</td>
            <td class="td-rate">${formatCurrency(item.rate)}</td>
            <td class="td-tax">${item.tax}%</td>
            <td class="td-amt"><strong>${formatCurrency(itemAmt)}</strong></td>
        `;
        DOM.prevItemsTbody.appendChild(tr);
    });

    DOM.prevSubtotal.textContent = formatCurrency(subtotal);

    // Tax Mode Handling
    const tMode = currentState.meta.taxMode;
    if (tMode === "NONE" || totalTax === 0) {
        DOM.prevCgstRow.classList.add('hidden');
        DOM.prevSgstRow.classList.add('hidden');
        DOM.prevIgstRow.classList.add('hidden');
    } else if (tMode === "IGST" || tMode === "FLAT") {
        DOM.prevCgstRow.classList.add('hidden');
        DOM.prevSgstRow.classList.add('hidden');
        DOM.prevIgstRow.classList.remove('hidden');
        DOM.prevIgstRow.querySelector('span:first-child').textContent = tMode === "IGST" ? "IGST (Inter-State)" : "Tax Amount";
        DOM.prevIgstAmt.textContent = formatCurrency(totalTax);
    } else {
        // CGST + SGST (Half each)
        const halfTax = totalTax / 2;
        DOM.prevCgstRow.classList.remove('hidden');
        DOM.prevSgstRow.classList.remove('hidden');
        DOM.prevIgstRow.classList.add('hidden');
        DOM.prevCgstAmt.textContent = formatCurrency(halfTax);
        DOM.prevSgstAmt.textContent = formatCurrency(halfTax);
    }

    // Discount & Shipping
    const disc = currentState.extras.discount || 0;
    if (disc > 0) {
        DOM.prevDiscountRow.classList.remove('hidden');
        DOM.prevDiscountAmt.textContent = `-${formatCurrency(disc)}`;
    } else {
        DOM.prevDiscountRow.classList.add('hidden');
    }

    const ship = currentState.extras.shipping || 0;
    if (ship > 0) {
        DOM.prevShippingRow.classList.remove('hidden');
        DOM.prevShippingAmt.textContent = formatCurrency(ship);
    } else {
        DOM.prevShippingRow.classList.add('hidden');
    }

    const grandTotal = Math.max(0, subtotal + totalTax - disc + ship);
    DOM.prevGrandTotal.textContent = formatCurrency(grandTotal);

    // Words
    const currName = currentState.meta.currency === "INR" ? "Rupees" : currentState.meta.currency;
    DOM.prevWords.textContent = `${numberToWords(Math.round(grandTotal))} ${currName} Only`;

    // Notes
    DOM.prevBankDetails.textContent = currentState.notes.bankDetails || "Bank info not specified.";
    DOM.prevTerms.textContent = currentState.notes.terms || "Thank you for your business!";

    // Render UPI Payment QR Code
    const upi = currentState.notes.upiId;
    if (upi && grandTotal > 0 && DOM.prevQrBox) {
        const upiUrl = `upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent(currentState.sender.name || "Merchant")}&am=${grandTotal.toFixed(2)}&cu=INR`;
        DOM.prevQrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(upiUrl)}`;
        DOM.prevQrId.textContent = upi;
        DOM.prevQrBox.classList.remove('hidden');
    } else if (DOM.prevQrBox) {
        DOM.prevQrBox.classList.add('hidden');
    }

    // Render GSTR Tax Summary Table
    if (DOM.prevTaxTableBox && DOM.prevTaxTbody) {
        if (totalTax > 0 && tMode !== "NONE") {
            const hsnMap = {};
            currentState.items.forEach(it => {
                const hCode = (it.hsn && it.hsn.trim()) ? it.hsn.trim() : "General";
                if (!hsnMap[hCode]) hsnMap[hCode] = { taxable: 0, taxRate: it.tax, taxAmt: 0 };
                const amt = it.qty * it.rate;
                hsnMap[hCode].taxable += amt;
                hsnMap[hCode].taxAmt += (amt * it.tax) / 100;
            });
            
            DOM.prevTaxTbody.innerHTML = "";
            Object.keys(hsnMap).forEach(code => {
                const data = hsnMap[code];
                const tr = document.createElement('tr');
                let cgstAmt = 0, sgstAmt = 0, igstAmt = 0;
                if (tMode === "IGST" || tMode === "FLAT") {
                    igstAmt = data.taxAmt;
                } else {
                    cgstAmt = data.taxAmt / 2;
                    sgstAmt = data.taxAmt / 2;
                }
                tr.innerHTML = `
                    <td><strong>${escapeHtml(code)}</strong> (${data.taxRate}%)</td>
                    <td>${formatCurrency(data.taxable)}</td>
                    <td>${cgstAmt > 0 ? formatCurrency(cgstAmt) : "-"}</td>
                    <td>${sgstAmt > 0 ? formatCurrency(sgstAmt) : "-"}</td>
                    <td>${igstAmt > 0 ? formatCurrency(igstAmt) : "-"}</td>
                    <td><strong>${formatCurrency(data.taxAmt)}</strong></td>
                `;
                DOM.prevTaxTbody.appendChild(tr);
            });
            DOM.prevTaxTableBox.classList.remove('hidden');
        } else {
            DOM.prevTaxTableBox.classList.add('hidden');
        }
    }
}

/* ==========================================================================
   THEME & ACCENT PALETTE
   ========================================================================== */
function initTheme() {
    const savedTheme = localStorage.getItem('invoify_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    const savedAccent = localStorage.getItem('invoify_accent') || 'emerald';
    setAccentColor(savedAccent);
}

function toggleTheme() {
    const curr = document.documentElement.getAttribute('data-theme');
    const next = curr === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('invoify_theme', next);
}

function setAccentColor(color) {
    document.documentElement.setAttribute('data-accent', color);
    localStorage.setItem('invoify_accent', color);
    DOM.paletteBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.color === color);
    });
}

/* ==========================================================================
   URL HASH PERSISTENCE & SHARING
   ========================================================================== */
function saveStateToHashSilently() {
    try {
        const encoded = btoa(encodeURIComponent(JSON.stringify(currentState)));
        history.replaceState(null, null, `#data=${encoded}`);
    } catch (err) {}
}

function loadFromUrlOrSample() {
    if (window.location.hash && window.location.hash.startsWith('#data=')) {
        try {
            const encoded = window.location.hash.replace('#data=', '');
            const jsonStr = decodeURIComponent(atob(encoded));
            currentState = JSON.parse(jsonStr);
        } catch (err) {
            currentState = JSON.parse(JSON.stringify(SAMPLE_STATE));
        }
    } else {
        currentState = JSON.parse(JSON.stringify(SAMPLE_STATE));
    }
    populateFormFromState();
}

function shareInvoiceUrl() {
    saveStateToHashSilently();
    navigator.clipboard.writeText(window.location.href).then(() => {
        showToast("Sharable invoice link copied to clipboard!");
    }).catch(() => {
        showToast("Press Ctrl+C to copy URL from browser address bar.");
    });
}

/* ==========================================================================
   UTILITIES (NUMBER TO WORDS & HELPERS)
   ========================================================================== */
function showToast(msg) {
    DOM.toastMessage.textContent = msg;
    DOM.toast.classList.remove('hidden');
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => {
        DOM.toast.classList.add('hidden');
    }, 3000);
}

function escapeHtml(text) {
    if (!text) return "";
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function numberToWords(num) {
    if (num === 0) return "Zero";
    const a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
    const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    function inWords(n) {
        if ((n = n.toString()).length > 9) return 'Overflow';
        const n_arr = ('000000000' + n).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
        if (!n_arr) return '';
        let str = '';
        str += (n_arr[1] != 0) ? (a[Number(n_arr[1])] || b[n_arr[1][0]] + ' ' + a[n_arr[1][1]]) + 'Crore ' : '';
        str += (n_arr[2] != 0) ? (a[Number(n_arr[2])] || b[n_arr[2][0]] + ' ' + a[n_arr[2][1]]) + 'Lakh ' : '';
        str += (n_arr[3] != 0) ? (a[Number(n_arr[3])] || b[n_arr[3][0]] + ' ' + a[n_arr[3][1]]) + 'Thousand ' : '';
        str += (n_arr[4] != 0) ? (a[Number(n_arr[4])] || b[n_arr[4][0]] + ' ' + a[n_arr[4][1]]) + 'Hundred ' : '';
        str += (n_arr[5] != 0) ? ((str != '') ? 'and ' : '') + (a[Number(n_arr[5])] || b[n_arr[5][0]] + ' ' + a[n_arr[5][1]]) : '';
        return str.trim();
    }
    return inWords(num);
}
