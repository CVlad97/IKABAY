import {useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
import { Package, Search } from 'lucide-react';
import { marineSelection } from '../data/marineSelection';
const eur=n=>new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n);
export default function SelectionPage(){
 const [q,setQ]=useState(''),[category,setCategory]=useState('');
 const categories=[...new Set(marineSelection.map(x=>x.category))].sort();
 const rows=useMemo(()=>marineSelection.filter(x=>(!category||x.category===category)&&x.name.toLowerCase().includes(q.toLowerCase())),[q,category]);
 return <section className="pageSection"><div className="hero"><span className="badge"><Package size={15}/> IKABAY Marine</span><h1>Notre sélection nautique</h1><p>Références en cours de qualification. Les anciens tarifs, stocks et images non authentifiés ne sont pas publiés comme des offres de vente. Aucun paiement sur cette sélection.</p><Link className="btn btnPrimary" to="/marketplace">Boutique internationale</Link></div>
 <div className="card" style={{padding:18,margin:'20px 0',display:'flex',gap:12,flexWrap:'wrap'}}><Search size={20}/><input aria-label="Recherche" className="input" placeholder="Rechercher une référence" value={q} onChange={e=>setQ(e.target.value)}/><select aria-label="Catégorie" className="input" value={category} onChange={e=>setCategory(e.target.value)}><option value="">Toutes catégories</option>{categories.map(c=><option key={c}>{c}</option>)}</select></div>
 <p>{rows.length} références</p><div className="cardGrid">{rows.map(x=><article className="card" style={{padding:18}} key={x.id}><span className="badge">En qualification</span><h3>{x.name}</h3><p>{x.category}</p><p>Prix de vente et disponibilité non confirmés.</p></article>)}</div></section>;
}
