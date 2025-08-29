export function maskPhone(value: string): string {
    const cleaned = value.replace(/\D/g, "");


    return cleaned
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2");
}