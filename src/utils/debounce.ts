export function debounce(func, timeout = 300) {
    let timer: string | number | NodeJS.Timeout;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            func.apply(this, args);
        }, timeout);
    };
}