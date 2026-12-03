document.addEventListener('DOMContentLoaded', () => {
    setupLanguage();
    setupHeader();
    setupTabs();
    setupFaq();
    setupPreviews();
});

function setupHeader() {
    const header = document.querySelector('.header');
    const hero = document.querySelector('.hero');

    if (!header || !hero) {
        return;
    }

    const updateHeader = () => {
        const heroLimit = Math.max(
            hero.offsetHeight - header.offsetHeight,
            0
        );

        header.classList.toggle(
            'header--is-hidden',
            window.scrollY < heroLimit
        );
    };

    updateHeader();

    window.addEventListener(
        'scroll',
        updateHeader,
        { passive: true }
    );

    window.addEventListener(
        'resize',
        updateHeader
    );
}

function setupTabs() {
    const buttons = Array.from(
        document.querySelectorAll('[data-tab-button]')
    );

    const panels = Array.from(
        document.querySelectorAll('[data-tab-id]')
    );

    if (!buttons.length || !panels.length) {
        return;
    }

    const tabsContainer = buttons[0].parentElement;

    if (tabsContainer) {
        tabsContainer.setAttribute(
            'role',
            'tablist'
        );
    }

    buttons.forEach((button, index) => {
        const tabId = button.dataset.tabButton;

        button.setAttribute(
            'role',
            'tab'
        );

        button.setAttribute(
            'aria-selected',
            button.classList.contains(
                'shows__tabs__button--is-active'
            )
                ? 'true'
                : 'false'
        );

        button.setAttribute(
            'tabindex',
            button.classList.contains(
                'shows__tabs__button--is-active'
            )
                ? '0'
                : '-1'
        );

        if (tabId) {
            button.id = `tab-${tabId}`;

            button.setAttribute(
                'aria-controls',
                `panel-${tabId}`
            );
        }

        button.addEventListener(
            'click',
            () => {
                activateTab(
                    button,
                    buttons,
                    panels
                );
            }
        );

        button.addEventListener(
            'keydown',
            (event) => {
                handleTabKeyboard(
                    event,
                    index,
                    buttons,
                    panels
                );
            }
        );
    });

    document.querySelectorAll('[data-footer-tab]').forEach(link => {
        link.addEventListener('click', () => {
            const button = buttons.find(item => item.dataset.tabButton === link.dataset.footerTab);
            if (button) activateTab(button, buttons, panels);
        });
    });

    panels.forEach((panel) => {
        const tabId = panel.dataset.tabId;

        panel.setAttribute(
            'role',
            'tabpanel'
        );

        if (tabId) {
            panel.id = `panel-${tabId}`;

            panel.setAttribute(
                'aria-labelledby',
                `tab-${tabId}`
            );
        }

        panel.hidden = !panel.classList.contains(
            'shows__list--is-active'
        );
    });
}

function activateTab(
    selectedButton,
    buttons,
    panels
) {
    const selectedTab =
        selectedButton.dataset.tabButton;

    if (!selectedTab) {
        return;
    }

    buttons.forEach((button) => {
        const isActive =
            button === selectedButton;

        button.classList.toggle(
            'shows__tabs__button--is-active',
            isActive
        );

        button.setAttribute(
            'aria-selected',
            String(isActive)
        );

        button.setAttribute(
            'tabindex',
            isActive ? '0' : '-1'
        );
    });

    panels.forEach((panel) => {
        const isActive =
            panel.dataset.tabId === selectedTab;

        panel.classList.toggle(
            'shows__list--is-active',
            isActive
        );

        panel.hidden = !isActive;
    });
}

function handleTabKeyboard(
    event,
    currentIndex,
    buttons,
    panels
) {
    const validKeys = [
        'ArrowLeft',
        'ArrowRight',
        'Home',
        'End'
    ];

    if (!validKeys.includes(event.key)) {
        return;
    }

    event.preventDefault();

    let nextIndex = currentIndex;

    if (event.key === 'ArrowRight') {
        nextIndex =
            (currentIndex + 1) %
            buttons.length;
    }

    if (event.key === 'ArrowLeft') {
        nextIndex =
            (currentIndex - 1 + buttons.length) %
            buttons.length;
    }

    if (event.key === 'Home') {
        nextIndex = 0;
    }

    if (event.key === 'End') {
        nextIndex =
            buttons.length - 1;
    }

    const nextButton =
        buttons[nextIndex];

    nextButton.focus();

    activateTab(
        nextButton,
        buttons,
        panels
    );
}

function setupFaq() {
    const questions = Array.from(
        document.querySelectorAll(
            '[data-faq-question]'
        )
    );

    if (!questions.length) {
        return;
    }

    questions.forEach((question, index) => {
        const item = question.closest(
            '.faq__questions__item'
        );

        const answer = item?.querySelector(
            '.faq__questions__item__answer'
        );

        if (!item || !answer) {
            return;
        }

        const answerId =
            `faq-answer-${index + 1}`;

        answer.id = answerId;

        question.setAttribute(
            'aria-controls',
            answerId
        );

        const isOpen =
            item.classList.contains(
                'faq__questions__item--is-open'
            );

        question.setAttribute(
            'aria-expanded',
            String(isOpen)
        );

        answer.hidden = !isOpen;

        question.addEventListener(
            'click',
            () => {
                toggleFaqItem(
                    item,
                    question,
                    answer,
                    questions
                );
            }
        );
    });
}

function toggleFaqItem(
    currentItem,
    currentQuestion,
    currentAnswer,
    questions
) {
    const openClass =
        'faq__questions__item--is-open';

    const willOpen =
        !currentItem.classList.contains(
            openClass
        );

    questions.forEach((question) => {
        const item = question.closest(
            '.faq__questions__item'
        );

        const answer = item?.querySelector(
            '.faq__questions__item__answer'
        );

        if (!item || !answer) {
            return;
        }

        item.classList.remove(
            openClass
        );

        question.setAttribute(
            'aria-expanded',
            'false'
        );

        answer.hidden = true;
    });

    if (!willOpen) {
        return;
    }

    currentItem.classList.add(
        openClass
    );

    currentQuestion.setAttribute(
        'aria-expanded',
        'true'
    );

    currentAnswer.hidden = false;
}

function setupPreviews() {
    const dialog = document.querySelector('#preview-dialog');
    if (!dialog || typeof dialog.showModal !== 'function') return;

    const title = dialog.querySelector('#preview-title');
    const description = dialog.querySelector('#preview-description');
    const price = dialog.querySelector('#preview-price');
    let opener;

    document.querySelectorAll('[data-preview-world], [data-preview-pass]').forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('article');
            if (!card) return;
            const isPass = button.hasAttribute('data-preview-pass');
            title.textContent = card.querySelector('h3').textContent.trim();
            description.textContent = card.querySelector(isPass ? '.pass-card__tagline' : '.realm-card__content p').textContent.trim().replace(/\s+/g, ' ');
            price.hidden = !isPass;
            price.textContent = isPass ? card.querySelector('.pass-card__price').innerText.trim().replace(/\s+/g, ' ') : '';
            opener = button;
            dialog.showModal();
        });
    });
    dialog.addEventListener('close', () => opener?.focus());
}
