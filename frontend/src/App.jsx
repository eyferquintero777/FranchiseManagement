import { useEffect, useState } from 'react'

const API = 'http://localhost:5000/api'

export default function App() {
  const [franchises, setFranchises] = useState([])
  const [branches, setBranches] = useState([])
  const [products, setProducts] = useState([])
  const [franchiseId, setFranchiseId] = useState('')
  const [branchId, setBranchId] = useState('')
  const [franchiseName, setFranchiseName] = useState('')
  const [branchName, setBranchName] = useState('')
  const [productName, setProductName] = useState('')
  const [stock, setStock] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  async function request(path, options = {}) {
    const response = await fetch(`${API}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options
    })
    const data = response.status === 204 ? null : await response.json().catch(() => null)
    if (!response.ok) throw new Error(data?.message || 'The request could not be completed.')
    return data
  }

  async function loadFranchises() {
    setLoading(true); setError('')
    try {
      const data = await request('/franchises')
      setFranchises(data)
      if (franchiseId && !data.some(item => item.id === Number(franchiseId))) {
        setFranchiseId(''); setBranchId('')
      }
    } catch (e) { setError(e.message) } finally { setLoading(false) }
  }

  async function loadBranches(id) {
    if (!id) { setBranches([]); setProducts([]); return }
    try {
      const data = await request(`/branches?franchiseId=${id}`)
      setBranches(data)
      setBranchId('')
      setProducts([])
    } catch (e) { setError(e.message) }
  }

  async function loadProducts(id) {
    if (!id) { setProducts([]); return }
    try { setProducts(await request(`/products?branchId=${id}`)) }
    catch (e) { setError(e.message) }
  }

  useEffect(() => { loadFranchises() }, [])
  useEffect(() => { loadBranches(franchiseId) }, [franchiseId])
  useEffect(() => { loadProducts(branchId) }, [branchId])

  async function submit(path, body, success, reset) {
    setError(''); setNotice('')
    try {
      await request(path, { method: 'POST', body: JSON.stringify(body) })
      setNotice(success); reset()
      if (path === '/franchises') await loadFranchises()
      if (path === '/branches') await loadBranches(franchiseId)
      if (path === '/products') await loadProducts(branchId)
    } catch (e) { setError(e.message) }
  }

  async function updateStock(id, value) {
    try {
      await request(`/products/${id}/stock`, { method: 'PATCH', body: JSON.stringify({ stock: Number(value) }) })
      setNotice('Stock updated successfully.')
      await loadProducts(branchId)
    } catch (e) { setError(e.message) }
  }

  return <main className="container">
    <header><div><p className="eyebrow">ADMINISTRATION PANEL</p><h1>Franchise Management</h1><p className="sub">Manage franchises, branches and product inventory.</p></div><span className="status">● API application</span></header>
    {error && <div className="alert error">{error}</div>}
    {notice && <div className="alert success">{notice}</div>}
    <section className="panel">
      <div className="section-title"><div><p className="eyebrow">01 / FRANCHISES</p><h2>Franchises</h2></div><span className="count">{franchises.length} total</span></div>
      <form onSubmit={e => { e.preventDefault(); submit('/franchises', { name: franchiseName }, 'Franchise created successfully.', () => setFranchiseName('')) }}>
        <input value={franchiseName} onChange={e => setFranchiseName(e.target.value)} placeholder="Franchise name" minLength="2" required />
        <button disabled={loading}>Add franchise</button>
      </form>
      {loading ? <p className="muted">Loading franchises...</p> : <div className="list">{franchises.map(f => <button key={f.id} className={`list-item ${String(f.id) === franchiseId ? 'selected' : ''}`} onClick={() => setFranchiseId(String(f.id))}><span>{f.name}</span><span>View branches →</span></button>)}</div>}
    </section>
    <section className="panel">
      <div className="section-title"><div><p className="eyebrow">02 / BRANCHES</p><h2>Branches</h2></div></div>
      <p className="muted">Selected franchise: <strong>{franchises.find(f => String(f.id) === franchiseId)?.name || 'None'}</strong></p>
      <form onSubmit={e => { e.preventDefault(); submit('/branches', { franchiseId: Number(franchiseId), name: branchName }, 'Branch created successfully.', () => setBranchName('')) }}>
        <input value={branchName} onChange={e => setBranchName(e.target.value)} placeholder="Branch name" minLength="2" required disabled={!franchiseId} />
        <button disabled={!franchiseId}>Add branch</button>
      </form>
      <div className="list">{branches.map(b => <button key={b.id} className={`list-item ${String(b.id) === branchId ? 'selected' : ''}`} onClick={() => setBranchId(String(b.id))}><span>{b.name}</span><span>View products →</span></button>)}</div>
      {!franchiseId && <p className="muted">Select a franchise to view or add its branches.</p>}
    </section>
    <section className="panel">
      <div className="section-title"><div><p className="eyebrow">03 / INVENTORY</p><h2>Products & stock</h2></div><span className="count">{products.length} products</span></div>
      <p className="muted">Selected branch: <strong>{branches.find(b => String(b.id) === branchId)?.name || 'None'}</strong></p>
      <form onSubmit={e => { e.preventDefault(); submit('/products', { branchId: Number(branchId), name: productName, stock: Number(stock) }, 'Product created successfully.', () => { setProductName(''); setStock(0) }) }}>
        <input value={productName} onChange={e => setProductName(e.target.value)} placeholder="Product name" minLength="2" required disabled={!branchId} />
        <input type="number" min="0" value={stock} onChange={e => setStock(e.target.value)} aria-label="Initial stock" required disabled={!branchId} />
        <button disabled={!branchId}>Add product</button>
      </form>
      <div className="products">{products.map(p => <div className="product" key={p.id}><div><strong>{p.name}</strong><small>Product #{p.id}</small></div><label>Stock <input aria-label={`Stock for ${p.name}`} type="number" min="0" defaultValue={p.stock} onBlur={e => { if (Number(e.target.value) !== p.stock) updateStock(p.id, e.target.value) }} /></label></div>)}</div>
      {!branchId && <p className="muted">Select a branch to view or add products.</p>}
    </section>
    <footer>Franchise Management · Junior Fullstack Technical Test</footer>
  </main>
}
