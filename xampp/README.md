# Stockroom PHP API for XAMPP

1. Copy this `xampp` folder to `C:\xampp\htdocs\stockroom` (Windows) or `/opt/lampp/htdocs/stockroom`.
2. Start Apache and MySQL in the XAMPP Control Panel.
3. Open phpMyAdmin → Import → choose `schema.sql`.
4. Copy `config.example.php` to `config.local.php` and set your MySQL password and the exact frontend origin.
5. Create the first administrator (only works while no users exist):
   - Windows: `set STOCKROOM_ADMIN_PASSWORD=YourLongPassword123` then `C:\xampp\php\php.exe bin\create-admin.php admin@company.com "Alex Morgan"`
   - Linux/macOS: `STOCKROOM_ADMIN_PASSWORD='YourLongPassword123' /opt/lampp/bin/php bin/create-admin.php admin@company.com "Alex Morgan"`
6. Delete `bin/create-admin.php` from the web server afterwards.

Base URL: `http://localhost/stockroom/api`

| Endpoint | Method | Roles |
|---|---|---|
| login.php / logout.php / me.php | POST / POST / GET | everyone with an account |
| admin/users.php | GET, POST (create), PATCH (edit or activate/deactivate), DELETE | Admin |
| admin/config.php?entity=categories\|departments\|suppliers\|financial_years\|settings | GET, POST, PATCH, DELETE (unused categories/departments only) | Admin |
| lookups.php | GET | signed in |
| inventory.php?financial_year_id=1&department_id=2&search=&sort=name&page=1 | GET | signed in (Staff see own department) |
| add_stock.php | POST | Admin, Store Keeper |
| stock_out.php | POST | Admin, Store Keeper |
| reports.php?financial_year_id=1&department_id=2 | GET | signed in |
| transactions.php / audit.php | GET | signed in / Admin |

Send `Authorization: Bearer <token>` from login. Every stock write requires a unique `request_key` so retries never double-count.
There is no registration endpoint: only administrators create accounts.

## Node.js client example
```js
const API = process.env.STOCKROOM_API ?? 'http://localhost/stockroom/api';
async function call(path, token, options = {}) {
  const res = await fetch(`${API}/${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }), ...options.headers } });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error);
  return json.data;
}
const { token } = await call('login.php', null, { method: 'POST', body: JSON.stringify({ email, password }) });
await call('add_stock.php', token, { method: 'POST', body: JSON.stringify({ request_key: crypto.randomUUID(), financial_year_id: 1, name: 'Dell Latitude 5440', sku: 'ELC-001', category_id: 1, department_id: 1, supplier_id: 1, unit_cost: '890.00', quantity: 2, serialized: true, serial_numbers: ['DL-1', 'DL-2'] }) });
await call('stock_out.php', token, { method: 'POST', body: JSON.stringify({ request_key: crypto.randomUUID(), batch_id: 1, financial_year_id: 1, department_id: 1, quantity: 1, serial_numbers: ['DL-1'], receiver_name: 'Sarah Wilson', giver_signature: 'data:image/png;base64,...', receiver_signature: 'data:image/png;base64,...', device_timestamp: new Date().toISOString() }) });
const report = await call('reports.php?financial_year_id=1&department_id=1', token);
```
Sign out with `logout.php` when finished. Signature IP addresses are recorded by the server, not trusted from the client.

## Management requests
- Create financial year: POST `admin/config.php` with `entity: "financial_years"`, `name`, `start_date`, `end_date`. Dates must be real and non-overlapping.
- Set reporting currency: POST `admin/config.php` with `entity: "settings"`, `key: "currency"`, and `value` (USD, EUR, GBP, ZAR, KES, UGX, TZS, NGN, GHS, INR, CAD, AUD). Reports return the currency; this does not convert existing amounts.
- Rename category/department: PATCH `admin/config.php` with `entity`, `id`, `name`.
- Delete unused category/department: DELETE `admin/config.php` with `entity`, `id`. Referenced groups are protected.
- Activate/deactivate user: PATCH `admin/users.php` with `id` and boolean `active`. Existing sessions are revoked.
- Delete user: DELETE `admin/users.php` with `id`. Self-deletion and users referenced by stock, signatures, or audit history are protected; deactivate instead.
- Create user: POST `admin/users.php` with `email`, `display_name`, `password` (12–200 characters), `role`, optional `department_id`, and optional boolean `active`. Staff/Receiver requires a department.

All management actions require an authenticated Admin token. Preview controls remain session-only demonstrations, not live authorization. No schema changes are needed for these endpoints.
