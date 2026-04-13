module.exports = {
publicPath: process.env.NODE_ENV === 'production'
? '/git/' // ім'я репозиторію
: '/'
};