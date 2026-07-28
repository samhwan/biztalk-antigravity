// API Base Endpoint (동적 호스트 주소 사용)
const API_BASE = window.location.origin.includes('localhost') || window.location.origin.includes('127.0.0.1')
    ? window.location.origin
    : "";

// Audience Map
const AUDIENCE_NAMES = {
    boss: "👔 상사 / 임원",
    colleague: "🤝 타팀 동료",
    client: "🌐 고객 / 외부",
    team: "👥 팀 내 동료"
};

// DOM Elements & Initialization
document.addEventListener("DOMContentLoaded", () => {
    initAudienceButtons();
    initCharCounter();
});

// Audience Buttons Selection
function initAudienceButtons() {
    const buttons = document.querySelectorAll(".target-btn");
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const targetKey = btn.dataset.target;
            const targetBadge = document.getElementById("targetBadge");
            if (targetBadge && AUDIENCE_NAMES[targetKey]) {
                targetBadge.textContent = AUDIENCE_NAMES[targetKey];
            }
        });
    });
}

// Character Counter
function initCharCounter() {
    const textarea = document.getElementById("inputText");
    const counter = document.getElementById("currentCharCount");
    
    if (textarea && counter) {
        textarea.addEventListener("input", () => {
            counter.textContent = textarea.value.length;
        });
    }
}

// Sample Prompt Application
function applySample(sampleText) {
    const textarea = document.getElementById("inputText");
    const counter = document.getElementById("currentCharCount");
    if (textarea) {
        textarea.value = sampleText;
        if (counter) {
            counter.textContent = sampleText.length;
        }
        textarea.focus();
    }
}

// Convert Tone Function
async function convertTone() {
    const textInput = document.getElementById("inputText");
    const outputText = document.getElementById("outputText");
    const activeBtn = document.querySelector(".target-btn.active");
    
    const text = textInput ? textInput.value.trim() : "";
    const target = activeBtn ? activeBtn.dataset.target : "boss";

    if (!text) {
        alert("전달하고자 하는 내용을 입력해주세요.");
        if (textInput) textInput.focus();
        return;
    }

    setLoading(true);

    try {
        const response = await fetch(`${API_BASE}/api/convert`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: text,
                target_audience: target
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "말투 변환 실패");
        }

        if (outputText) {
            outputText.value = data.converted_text;
            // Scroll result section into view gracefully
            document.getElementById("resultSection")?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    } catch (error) {
        console.error("Tone Conversion Error:", error);
        alert(`말투 변환 중 오류가 발생했습니다: ${error.message}`);
    } finally {
        setLoading(false);
    }
}

// Loading State Toggle
function setLoading(isLoading) {
    const convertBtn = document.getElementById("convertBtn");
    const btnText = convertBtn?.querySelector(".btn-text");
    const btnSpinner = document.getElementById("btnSpinner");

    if (convertBtn) {
        convertBtn.disabled = isLoading;
    }

    if (isLoading) {
        if (btnText) btnText.textContent = "AI 변환 진행 중...";
        if (btnSpinner) btnSpinner.style.display = "inline-block";
    } else {
        if (btnText) btnText.textContent = "✨ 업무 말투로 변환하기";
        if (btnSpinner) btnSpinner.style.display = "none";
    }
}

// Copy Result to Clipboard
async function copyResult() {
    const outputText = document.getElementById("outputText");
    if (!outputText || !outputText.value.trim()) {
        showToast("복사할 변환 결과가 없습니다.");
        return;
    }

    try {
        await navigator.clipboard.writeText(outputText.value.trim());
        showToast("클립보드에 복사되었습니다! 📋");
    } catch (err) {
        // Fallback for older browsers
        outputText.select();
        document.execCommand("copy");
        showToast("클립보드에 복사되었습니다! 📋");
    }
}

// Toast Notification
function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}
