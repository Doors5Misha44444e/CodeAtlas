
let currentLanguage = 'javascript';


const languageExamples = {
    javascript: `// Ласкаво просимо до CodeAtlas!
function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log('Число Фібоначчі для 10:', fibonacci(10));`,
    python: `# Приклад на Python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print(f'Число Фібоначчі для 10: {fibonacci(10)}')`,
    cpp: `// Приклад на C++
#include <iostream>

int fibonacci(int n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

int main() {
    std::cout << "Число Фібоначчі для 10: " << fibonacci(10) << std::endl;
    return 0;
}`,
    java: `// Приклад на Java
public class Main {
    public static int fibonacci(int n) {
        if (n <= 1) return n;
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
    
    public static void main(String[] args) {
        System.out.println("Число Фібоначчі для 10: " + fibonacci(10));
    }
}`
};


const codeEditor = document.getElementById('codeEditor');
const lineNumbers = document.getElementById('lineNumbers');
const consoleOutput = document.getElementById('consoleOutput');
const codeGuideContent = document.getElementById('codeGuideContent');
const runCodeBtn = document.getElementById('runCode');
const analyzeSyntaxBtn = document.getElementById('analyzeSyntax');
const autoFormatBtn = document.getElementById('autoFormat');
const themeToggle = document.getElementById('themeToggle');
const searchBar = document.getElementById('searchBar');

function updateLineNumbers() {
    const lines = codeEditor.value.split('\n').length;
    lineNumbers.innerHTML = Array.from({length: lines}, (_, i) => i + 1).join('\n');
}


function highlightSyntax() {
    const code = codeEditor.value;
    let highlighted = code;
    
    if (currentLanguage === 'javascript') {
        highlighted = code
            .replace(/\b(function|const|let|var|if|else|return|for|while)\b/g, '<span class="syntax-keyword">$1</span>')
            .replace(/(['"`])([^'"`]*)\1/g, '<span class="syntax-string">$1$2$1</span>')
            .replace(/(\/\/.*$)/gm, '<span class="syntax-comment">$1</span>');
    }
    
    return highlighted;
}


function runCode() {
    if (currentLanguage !== 'javascript') {
        consoleOutput.innerHTML = '<div class="error-highlight p-2 rounded">⚠️ Запуск коду доступний тільки для JavaScript. Використовуйте "Аналіз синтаксису" для інших мов.</div>';
        return;
    }

    consoleOutput.innerHTML = '';
    const originalLog = console.log;
    const outputs = [];
    
    
    console.log = function(...args) {
        outputs.push(args.map(arg => {
            if (typeof arg === 'object') {
                return JSON.stringify(arg, null, 2);
            }
            return String(arg);
        }).join(' '));
    };

    try {
        const code = codeEditor.value;
        new Function(code)();  
        
        if (outputs.length === 0) {
            consoleOutput.innerHTML = '<div class="success-highlight p-2 rounded">✅ Код успішно виконано (вивід відсутній)</div>';
        } else {
            consoleOutput.innerHTML = outputs.map(out => 
                `<div class="success-highlight p-2 rounded mb-1">${out}</div>`
            ).join('');
        }
    } catch (error) {
        consoleOutput.innerHTML = `<div class="error-highlight p-2 rounded">❌ Помилка: ${error.message}</div>`;
    } finally {
        console.log = originalLog;  
    }
    
    updateCodeGuide();
}


function analyzeSyntax() {
    const code = codeEditor.value;
    const lines = code.split('\n').length;
    const functions = (code.match(/function|def|int|public/g) || []).length;
    
    consoleOutput.innerHTML = `
        <div class="success-highlight p-2 rounded mb-2">
            ✅ Аналіз синтаксису для ${currentLanguage.toUpperCase()}:<br>
            • ${lines} рядків коду<br>
            • ${functions} функці${functions !== 1 ? 'й' : 'я'} виявлено<br>
            • Синтаксичних помилок не знайдено (симуляція)
        </div>
    `;
    
    updateCodeGuide();
}


function autoFormat() {
    let code = codeEditor.value;
    
    if (currentLanguage === 'javascript') {
        let indent = 0;
        const formatted = code.split('\n').map(line => {
            const trimmed = line.trim();
            if (trimmed.includes('}')) indent = Math.max(0, indent - 1);
            const formattedLine = '  '.repeat(indent) + trimmed;
            if (trimmed.includes('{')) indent++;
            return formattedLine;
        }).join('\n');
        
        codeEditor.value = formatted;
        updateLineNumbers();
        
        consoleOutput.innerHTML = '<div class="success-highlight p-2 rounded">✅ Код успішно відформатовано!</div>';
    } else {
        consoleOutput.innerHTML = '<div class="error-highlight p-2 rounded">⚠️ Автоформатування оптимізовано для JavaScript</div>';
    }
}


function updateCodeGuide() {
    const explanations = {
        javascript: `Цей JavaScript код реалізує послідовність Фібоначчі за допомогою рекурсії. Функція обчислює n-те число Фібоначчі, викликаючи себе зі зменшеними значеннями. Хоча це елегантно, цей підхід має експоненційну складність O(2^n). Для кращої продуктивності розгляньте мемоізацію або ітеративний підхід.`,
        python: `Ця Python-функція обчислює числа Фібоначчі рекурсивно. Чистий синтаксис Python робить її дуже читабельною. Розгляньте додавання анотацій типів (def fibonacci(n: int) -> int:) для кращої документації коду.`,
        cpp: `Реалізація на C++ з правильним підключенням заголовків та функцією main. Цей рекурсивний підхід працює, але для продакшен-коду розгляньте ітеративне рішення або динамічне програмування, щоб уникнути переповнення стека.`,
        java: `Об'єктно-орієнтована структура Java вимагає класу з методом main. Ця реалізація дотримується Java-конвенцій. Розгляньте додавання валідації введення та обробку більших чисел за допомогою BigInteger.`
    };
    
    codeGuideContent.innerHTML = `<span class="typing-effect">${explanations[currentLanguage]}</span>`;
}


document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        
        document.querySelectorAll('.lang-btn').forEach(b => {
            b.classList.remove('neon-glow', 'bg-violet-600');
            b.classList.add('glassmorphism');
        });
        
        this.classList.add('neon-glow', 'bg-violet-600');
        this.classList.remove('glassmorphism');
        
      
        currentLanguage = this.dataset.lang;
        codeEditor.value = languageExamples[currentLanguage];
        updateLineNumbers();
        updateCodeGuide();
    });
});


document.querySelectorAll('.lang-item').forEach(item => {
    item.addEventListener('click', function() {
        const lang = this.dataset.lang;
        document.querySelector(`[data-lang="${lang}"].lang-btn`).click();
    });
});


themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    this.innerHTML = isLight ? 
        '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>' :
        '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>';
});


searchBar.addEventListener('input', function() {
    const query = this.value.toLowerCase();
    document.querySelectorAll('.lang-item').forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? 'block' : 'none';
    });
});


codeEditor.addEventListener('input', updateLineNumbers);
codeEditor.addEventListener('scroll', () => {
    lineNumbers.scrollTop = codeEditor.scrollTop;  
});


runCodeBtn.addEventListener('click', runCode);
analyzeSyntaxBtn.addEventListener('click', analyzeSyntax);
autoFormatBtn.addEventListener('click', autoFormat);


updateLineNumbers();
updateCodeGuide();
