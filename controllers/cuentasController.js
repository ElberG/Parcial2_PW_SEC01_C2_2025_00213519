const path = require('path');
const fs = require('fs');

const dataPath = path.join(__dirname, '..', 'data', 'accounts.json');

function readAccounts() {
    const raw = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(raw);
}

exports.listarCuentas = (req, res) => {
    const accounts = readAccounts();
    res.json({
        count: accounts.length,
        data: accounts
    });
};

exports.obtenerCuentaPorId = (req, res) => {
    const { id } = req.params;
    const accounts = readAccounts();
    const account = accounts.find(a => a._id === id);

    if (account) {
        res.json({ finded: true, account });
    } else {
        res.json({ finded: false, account: null });
    }
};

exports.buscarCuentas = (req, res) => {
    const { queryParam } = req.query;
    if (!queryParam) {
        return res.status(400).json({ error: "Falta queryParam en la consulta" });
    }

    const q = queryParam.toLowerCase();
    const accounts = readAccounts();

    const matches = accounts.filter(a =>
        a._id.toLowerCase() === q ||
        (a.client && a.client.toLowerCase().includes(q)) ||
        (a.gender && a.gender.toLowerCase() === q)
    );

    if (matches.length === 0) {
        return res.json({ finded: false });
    } else if (matches.length === 1) {
        return res.json({ finded: true, account: matches[0] });
    } else {
        return res.json({ finded: true, data: matches });
    }
};

exports.obtenerBalanceTotal = (req, res) => {
    const accounts = readAccounts();

    const activeAccounts = accounts.filter(a => a.isActive);

    if (activeAccounts.length === 0) {
        return res.json({
            status: false,
            accountBalance: 0
        });
    }

    const total = activeAccounts.reduce((sum, acc) => {
        const numericBalance = parseFloat(acc.balance.replace(/[$,]/g, ""));
        return sum + (isNaN(numericBalance) ? 0 : numericBalance);
    }, 0);

    res.json({
        status: true,
        accountBalance: total
    });
};