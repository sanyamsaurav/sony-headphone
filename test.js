try {
    const next = require('next');
    console.log('Next loaded successfully');
} catch (e) {
    console.error('Failed to load next:', e);
    process.exit(1);
}
