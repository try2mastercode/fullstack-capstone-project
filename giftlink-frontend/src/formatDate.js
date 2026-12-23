// gift.date_added is a Unix timestamp in seconds
export default function formatDate(timestamp) {
    return new Date(timestamp * 1000).toLocaleDateString('default', {
        year: 'numeric', month: 'long', day: 'numeric',
    });
}
