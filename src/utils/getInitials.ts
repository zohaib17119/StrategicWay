export const getInitials = (name: string) => {
    if (!name) return ""
    name = name.trim();
    const words = name.split(" ").filter(w => w)

    if (words.length >= 2) {
        const firstInitial = words[0][0]?.toUpperCase();
        const secondInitial = words[1][0]?.toUpperCase();

        return firstInitial + secondInitial;
    } else {
        const firstInitial = words[0][0]?.toUpperCase();
        const secondInitial = words[0][1]?.toUpperCase();
        return firstInitial + secondInitial;
    }
}