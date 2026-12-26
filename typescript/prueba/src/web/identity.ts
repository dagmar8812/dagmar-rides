globalThis.RideIdentity=Object.freeze({
 client:(s:unknown):s is string=>typeof s==='string'&&s.length<=100&&/\p{L}/u.test(s)&&!/[\u0000-\u001f<>]/.test(s),
 phone:(s:unknown):s is string=>typeof s==='string'&&s.length<=30&&/^\+?[\d() .-]+$/.test(s.trim())&&/^[0-9]{7,15}$/.test(s.replace(/\D/g,'')),
 email:(s:unknown):s is string=>typeof s==='string'&&s.length<=150&&/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(s.trim())
})
