import {useEffect,useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
import {Ship,Plane,Users,PackageCheck} from 'lucide-react';
import {getProviderStatus} from '../services/dropshippingApi';
const eur=n=>new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n);
export default function GroupBuyPage(){
 const [target,setTarget]=useState(1000),[price,setPrice]=useState(25),[qty,setQty]=useState(0),[providers,setProviders]=useState(null);
 useEffect(()=>{getProviderStatus().then(d=>setProviders(d.providers||[])).catch(()=>setProviders([]));},[]);
 const units=Math.ceil(target/price),amount=qty*price;
 return <section className="pageSection">
 <div className="hero"><span className="badge"><Users size={15}/> IKABAY Group Buy</span><h1>Achetez ensemble, transportez mieux</h1><p>Nos futures campagnes réuniront les commandes avant consolidation. Les prix, dates de clôture et livraisons seront affichés uniquement après validation fournisseur.</p><Link className="btn btnPrimary" to="/marketplace">Explorer la boutique</Link></div>
 <div className="cardGrid" style={{margin:'22px 0'}}><article className="card" style={{padding:20}}><Plane/><h2>Express aérien</h2><p>Commande individuelle, selon disponibilité et tarif du transporteur.</p></article><article className="card" style={{padding:20}}><Ship/><h2>Groupage maritime</h2><p>Départ après seuil confirmé et validation du coût complet.</p></article><article className="card" style={{padding:20}}><PackageCheck/><h2>Suivi de commande</h2><p>Consultez les événements enregistrés, sans date de livraison inventée.</p><Link to="/suivi">Suivre mon colis</Link></article></div>
 <div className="card" style={{padding:22}}><h2>Simulateur de campagne</h2><p>Simulation uniquement : aucune réservation, vente ou collecte de paiement.</p><div style={{display:'grid',gap:12,maxWidth:560}}>
 <label>Objectif de ventes (€)<input className="input" type="number" min="1" value={target} onChange={e=>setTarget(Math.max(1,Number(e.target.value)||1))}/></label>
 <label>Prix unitaire (€)<input className="input" type="number" min="0.01" step=".01" value={price} onChange={e=>setPrice(Math.max(.01,Number(e.target.value)||.01))}/></label>
 <label>Quantité simulée<input className="input" type="number" min="0" value={qty} onChange={e=>setQty(Math.max(0,Math.floor(Number(e.target.value)||0)))}/></label>
 <progress max={target} value={Math.min(target,amount)} style={{width:'100%'}}/><strong>{qty} / {units} unités · {eur(amount)} / {eur(target)}</strong>
 <p>{amount>=target?'Seuil simulé atteint. Validation du financement, du MOQ et du transport encore nécessaire.':'Seuil simulé non atteint.'}</p></div></div>
 <div className="card" style={{padding:20,marginTop:20}}><h2>Campagnes disponibles</h2><p>Aucune campagne d'achat groupé vérifiée ouverte pour le moment.</p><p>{providers===null?'Vérification du service catalogue…':providers.length?'Passerelle catalogue joignable. Disponibilité des articles à vérifier.':'Passerelle catalogue indisponible.'}</p></div>
 </section>;
}
