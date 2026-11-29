function bookChoices() {
    return bibleBooks.map(book => ({
        value: book.key, label: book.label, cover: book.key, group: book.testament
    }));
}

function pickerButton(title, choices, {value = choices[0].value, search, books, grid, test} = {}) {
    const trigger = button('', () => showPicker(title, choices, {
        selected: trigger.value, search, books, grid, test,
        choose(next) {
            if (next === trigger.value) return;
            trigger.value = next;
            trigger.dispatchEvent(new Event('change', {bubbles:true}));
        }
    }), 'picker-trigger');
    trigger.setAttribute('aria-haspopup','dialog');
    let selected;
    Object.defineProperty(trigger, 'value', {
        get: () => selected,
        set(next) {
            const item = choices.find(option => option.value === next);
            if (!item) return;
            selected = next;
            trigger.textContent = item.label;
            trigger.setAttribute('aria-label', title + ' — ' + item.label);
        }
    });
    trigger.value = value;
    return trigger;
}

function showPicker(title, choices, {selected, search, books, grid, test, choose}) {
    const dialog = node('dialog','','picker-dialog');
    const heading = node('h2',title);
    heading.id = 'picker-heading';
    dialog.setAttribute('aria-labelledby',heading.id);
    const close = button('✕', () => dialog.close(),'picker-close');
    close.setAttribute('aria-label','Fechar');
    const head = node('header');
    head.append(heading,close);
    dialog.append(head);
    let group = '';
    const input = node('input');
    if (search) {
        input.type = 'search';
        input.placeholder = search;
        input.setAttribute('aria-label',search);
        input.addEventListener('input',draw);
        dialog.append(input);
    }
    if (books) {
        const filters = node('div','','picker-filters');
        for (const [key, label] of [['','Todos'],['old','Antigo'],['new','Novo']]) {
            const filter = button(label, () => {
                group = key;
                for (const item of filters.children) item.setAttribute('aria-pressed',String(item === filter));
                draw();
            },'picker-filter');
            filter.setAttribute('aria-pressed', String(!key));
            filters.append(filter);
        }
        dialog.append(filters);
    }
    const list = node('div','',grid?'picker-list picker-grid':'picker-list');
    dialog.append(list);
    if (test) dialog.append(button('▷ Ouvir teste', () => test(selected),'picker-test'));
    let cleaned = false;
    function cleanup() {
        if (cleaned) return;
        cleaned = true;
        test?.(null);
        dialog.remove();
    }
    dialog.addEventListener('close',cleanup);
    dialog.addEventListener('click',event => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    dialog.addEventListener('keydown',event => {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        const items = Array.from(list.querySelectorAll('button'));
        const index = items.indexOf(document.activeElement);
        if (index < 0) return;
        event.preventDefault();
        items[(index + (event.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length].focus();
    });
    function draw() {
        list.replaceChildren();
        const query = readerNormalize(input.value);
        for (const option of choices) {
            if ((group && option.group !== group) || !readerNormalize(option.label).includes(query)) continue;
            const item = button('', () => {
                dialog.close();
                cleanup();
                choose(option.value);
            },'picker-option');
            item.setAttribute('aria-pressed',String(selected === option.value));
            if(option.cover) item.append(bookCover(option.cover));
            if(option.mark) {
                const swatch = node('span','','picker-swatch');
                swatch.dataset.mark = option.mark;
                item.append(swatch);
            }
            const caption = node('span',option.label);
            if (option.detail) caption.append(node('small',option.detail));
            item.append(caption);
            if (selected === option.value && !grid) {
                const check = node('span','✓','picker-check');
                check.setAttribute('aria-hidden','true');
                item.append(check);
            }
            list.append(item);
        }
        if (!list.children.length) {
            const message = node('p','Nenhuma opção encontrada.','picker-empty');
            message.setAttribute('role','status');
            list.append(message);
        }
    }
    draw();
    document.body.append(dialog);
    close.autofocus = true;
    dialog.showModal();
    list.querySelector('[aria-pressed="true"]')?.scrollIntoView({block:'nearest'});
}
