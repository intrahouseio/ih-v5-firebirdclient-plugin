const { createNativeClient, getDefaultLibraryFilename } = require('node-firebird-driver-native');
const iconv = require('iconv-lite'); // Для перекодировки Windows-1251 в UTF-8

async function main() {
    // Конфигурация подключения
    const connectionOptions = {
        host: '192.168.0.87',
        port: 3050,
        database: 'C:/db/db.gdb', // Укажите путь к вашей базе данных
        user: 'SYSDBA',
        password: 'masterkey',
        encoding: 'WIN1251' // Указываем кодировку Windows-1251
    };

    try {
        // Создаём клиент для Firebird
        const client = createNativeClient(getDefaultLibraryFilename());

        // Подключаемся к базе данных
        const attachment = await client.connect(
            `${connectionOptions.host}:${connectionOptions.database}`,
            connectionOptions.user,
            connectionOptions.password,
            connectionOptions.encoding
        );

        console.log('Успешно подключено к базе данных');

        // Создаём транзакцию
        const transaction = await attachment.startTransaction();

        // Выполняем запрос
        const statement = await attachment.prepare(transaction, 'SELECT ID, NAME FROM TEST');
        const result = await statement.executeQuery(transaction);

        // Извлекаем строки
        const rows = await result.fetch();
        for (const row of rows) {
            const id = row.getInt(0); // Получаем ID (INTEGER)
            const nameBuffer = row.getString(1); // Получаем NAME как буфер (в WIN1251)
            const name = iconv.decode(Buffer.from(nameBuffer), 'win1251'); // Декодируем в UTF-8
            console.log(`ID: ${id}, NAME: ${name}`);
        }

        // Закрываем ресурсы
        await result.close();
        await statement.close();
        await transaction.commit();
        await attachment.disconnect();

        console.log('Соединение закрыто');
    } catch (err) {
        console.error('Ошибка:', err);
    }
}

main();