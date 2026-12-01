export function extractYear(releaseDate) {
    if (!releaseDate) {
        return "Ano não informado";
    }

    const match = String(releaseDate).match(/\b\d{4}\b/);
    return match ? match[0] : String(releaseDate);
}