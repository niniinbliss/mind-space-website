// 1. ტაბებს შორის გადართვა (სიახლეები / შეხვედრები / ანონიმური წერილი)
function switchTab(tabId, btnElement) {
    // ყველა პანელის დამალვა
    const panels = document.querySelectorAll('.tab-panel');
    panels.forEach(panel => panel.classList.remove('active'));

    // ყველა ღილაკიდან active კლასის მოხსნა
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // არჩეული პანელისა და ღილაკის გააქტიურება
    document.getElementById(tabId).classList.add('active');
    btnElement.classList.add('active');
}

// 2. შეტყობინების (Toast) გამოჩენა ქვედა ნაწილში
let toastTimeout;
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// 3. ძიების ფუნქცია (.searchable ელემენტების გაფილტვრა)
function filterContent() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const items = document.querySelectorAll('.searchable');

    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(query)) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
}

// 4. გამოკითხვაში ხმის მიცემა
const pollVotes = [12, 19, 9]; // საწყისი ხმები თითოეული ვარიანტისთვის
let hasVoted = false;

function votePoll(selectedOption, topicName) {
    const options = document.querySelectorAll('.poll-option');
    const selectedIndex = Array.from(options).indexOf(selectedOption);

    if (!hasVoted) {
        pollVotes[selectedIndex]++;
        hasVoted = true;
        showToast(`თქვენ ხმა მიეცით: ${topicName}`);
    } else {
        showToast('თქვენ უკვე მიეცით ხმა გამოკითხვაში');
    }

    const totalVotes = pollVotes.reduce((sum, count) => sum + count, 0);

    options.forEach((opt, idx) => {
        opt.classList.remove('selected');
        const percentSpan = opt.querySelector('.percent');
        const percentage = Math.round((pollVotes[idx] / totalVotes) * 100);
        if (percentSpan) {
            percentSpan.textContent = `${percentage}%`;
        }
    });

    selectedOption.classList.add('selected');
}

// 5. ფაილის ატვირთვისას ფაილის სახელის გამოჩენა
function handleFileUpload(input) {
    const fileLabel = document.getElementById('fileLabel');
    if (input.files && input.files.length > 0) {
        fileLabel.textContent = `არჩეული ფაილი: ${input.files[0].name}`;
        showToast('ფაილი წარმატებით მიმაგრდა 📎');
    } else {
        fileLabel.textContent = 'აირჩიეთ ფაილი ასატვირთად';
    }
}

// 6. ანონიმური წერილის გაგზავნა
function sendAnonymousLetter() {
    const textarea = document.getElementById('anonMessage');
    const fileInput = document.getElementById('letterFile');
    const fileLabel = document.getElementById('fileLabel');

    const text = textarea.value.trim();
    const hasFile = fileInput.files && fileInput.files.length > 0;

    if (!text && !hasFile) {
        showToast('გთხოვთ დაწეროთ წერილი ან ატვირთოთ ფაილი ✍️');
        return;
    }

    // ველების გასუფთავება გაგზავნის შემდეგ
    textarea.value = '';
    fileInput.value = '';
    fileLabel.textContent = 'აირჩიეთ ფაილი ასატვირთად';

    showToast('თქვენი ანონიმური წერილი წარმატებით გაიგზავნა! 💌');
}

// 7. მეტი ფსიქოლოგის დამატება (ისარზე დაჭერისას)
const extraPsychologists = [
    { name: 'ნინო', img: './images/project8.jpg' },
    { name: 'გიორგი', img: './images/project9.jpg' },
    { name: 'ელენე', img: './images/project10.jpg' }
];
let psychIndex = 0;

function addMorePsychologist() {
    if (psychIndex >= extraPsychologists.length) {
        showToast('ყველა ფსიქოლოგი ნაჩვენებია');
        return;
    }

    const psych = extraPsychologists[psychIndex];
    psychIndex++;

    const list = document.getElementById('psychList');
    const card = document.createElement('div');
    card.className = 'psych-card searchable';
    card.innerHTML = `
        <img src="${psych.img}" alt="${psych.name}" onerror="this.src='https://via.placeholder.com/150?text=${psych.name}'">
        <div class="psych-footer">
            <span class="psych-name">${psych.name}</span>
            <button class="plus-btn" onclick="showToast('არჩეულია ფსიქოლოგი: ${psych.name}')">+</button>
        </div>
    `;

    list.appendChild(card);
    showToast(`დაემატა ფსიქოლოგი: ${psych.name}`);
}