export function readyVideo(video) {
  return Boolean(video && /^[A-Za-z0-9_-]{11}$/.test(video.youtubeId) &&
    video.title?.trim() && video.description?.trim() && video.author?.trim() && video.rights?.trim() &&
    /^\/media\/[\w/.-]+$/.test(video.thumbnail) && !video.thumbnail.includes('..') &&
    /^\d{4}-\d{2}-\d{2}$/.test(video.uploadDate) &&
    Number.isFinite(Date.parse(video.uploadDate)) && new Date(video.uploadDate).toISOString().slice(0, 10) === video.uploadDate &&
    video.uploadDate <= new Date().toISOString().slice(0, 10) &&
    /^[a-z]{2}$/.test(video.spokenLanguage) && /^[a-z]{2}$/.test(video.transcriptLanguage) &&
    video.transcript?.trim() && video.transcriptReviewed === true);
}
