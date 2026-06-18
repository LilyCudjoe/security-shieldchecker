const passwordInput = document.getElementById('password-input');
const toggleVisibility = document.getElementById('toggle-visibility');
const strengthLabel = document.getElementById('strength-label');
const strengthPercentage = document.getElementById('strength-percentage');

const bars = [
    document.getElementById('bar-1'),
    document.getElementById('bar-2'),
    document.getElementById('bar-3'),
    document.getElementById('bar-4')
];

const requirements = {
    length: { el: document.getElementById('req-length'), test: (val) => val.length >= 8 },
    number: { el: document.getElementById('req-number'), test: (val) => /\d/.test(val) },
    special: { el: document.getElementById('req-special'), test: (val) => /[!@#$%^&*(),.?":{}|<>]/.test(val) },
    case: { el: document.getElementById('req-case'), test: (val) => /[a-z]/.test(val) && /[A-Z]/.test(val) }
};

toggleVisibility.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    toggleVisibility.querySelector('span').textContent = isPassword ? 'visibility_off' : 'visibility';
});

passwordInput.addEventListener('input', (e) => {
    const val = e.target.value;
    let score = 0;

    Object.keys(requirements).forEach(key => {
        const req = requirements[key];
        const passed = req.test(val);
        const icon = req.el.querySelector('.material-symbols-outlined');
        
        if (passed) {
            score++;
            icon.textContent = 'check_circle';
            icon.style.fontVariationSettings = "'FILL' 1";
            icon.classList.add('text-secondary');
            icon.classList.remove('text-on-surface-variant');
            req.el.classList.add('text-primary');
            req.el.classList.remove('text-on-surface-variant');
        } else {
            icon.textContent = val.length > 0 ? 'error' : 'circle';
            icon.style.fontVariationSettings = "'FILL' 0";
            icon.classList.remove('text-secondary');
            icon.classList.add('text-on-surface-variant');
            req.el.classList.remove('text-primary');
            req.el.classList.add('text-on-surface-variant');
        }
    });

    updateStrengthUI(score, val.length);
});

function updateStrengthUI(score, length) {
    if (length === 0) {
        strengthLabel.textContent = 'Enter password';
        strengthLabel.className = 'font-label-md text-label-md text-outline';
        strengthPercentage.textContent = '0%';
        bars.forEach(bar => bar.className = 'h-full strength-transition bg-surface-variant w-1/4');
        return;
    }

    let colorClass = 'bg-error';
    let label = 'Weak';
    let labelColor = 'text-error';
    let percent = '25%';

    if (score === 1) {
        percent = '25%';
    } else if (score === 2) {
        colorClass = 'bg-amber-500';
        label = 'Fair';
        labelColor = 'text-amber-600';
        percent = '50%';
    } else if (score === 3) {
        colorClass = 'bg-secondary';
        label = 'Medium';
        labelColor = 'text-secondary';
        percent = '75%';
    } else if (score === 4) {
        colorClass = 'bg-green-600';
        label = 'Strong';
        labelColor = 'text-green-600';
        percent = '100%';
    }

    strengthLabel.textContent = label;
    strengthLabel.className = `font-label-md text-label-md ${labelColor} font-bold`;
    strengthPercentage.textContent = percent;

    bars.forEach((bar, idx) => {
        if (idx < score) {
            bar.className = `h-full strength-transition ${colorClass} w-1/4`;
        } else {
            bar.className = 'h-full strength-transition bg-surface-variant w-1/4';
        }
    });
}