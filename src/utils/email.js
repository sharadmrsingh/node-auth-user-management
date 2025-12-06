async function sendEmail({ to, subject, text }) {
    console.log('--- pretend send email ---');
    console.log({ to, subject, text });
    return true;
}


module.exports = { sendEmail };