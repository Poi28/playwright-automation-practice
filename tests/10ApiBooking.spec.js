const {test, expect} = require('@playwright/test')

const baseUrl = 'https://restful-booker.herokuapp.com';

const booking = {
    firstname: 'Juan',
    lastname: 'Dela Cruz',
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2026-12-10', checkout: '2026-12-12' },
    additionalneeds: 'Breakfast'
};


test('booking CRUD flow', async({request})=>
{
    //Get token
    const auth = await request.post(`${baseUrl}/auth`, {
        data: {username: 'admin', password: 'password123'}
    });
    expect(auth.status()).toBe(200);
    const {token} = await auth.json();
    console.log('Token received:', Boolean(token));
    console.log('TOKEN:', token);
    expect(token).toBeTruthy();
    const headers = { Cookie: `token=${token}`, Accept: 'application/json'};

    //Create
    const create = await request.post(`${baseUrl}/booking`, {
        data: booking,
        headers: {Accept: 'application/json'}

    });
    expect(create.status()).toBe(200);
    const {bookingid} = await create.json();
    const url = `${baseUrl}/booking/${bookingid}`;

    //Read
    const read = await request.get(url, { headers });
    expect(read.status()).toBe(200);
    expect(await read.json()).toEqual(booking);
    
    //Update
    const updated = {...booking, firstname: 'Jehlee', totalprice: 200};
    const put = await request.put(url, {data: updated, headers});
    expect(put.status()).toBe(200);
    expect(await put.json()).toEqual(updated);

    //Delete
    const del = await request.delete(url, { headers });
    expect(del.status()).toBe(201);

    //Confirm deletion
    const gone = await request.get(url, { headers });
    expect(gone.status()).toBe(404);
});

test('delete without token returns 403', async ({ request }) => {
    // Create a booking
    const create = await request.post(`${baseUrl}/booking`, {
        data: booking,
        headers: { Accept: 'application/json' }
    });
    expect(create.status()).toBe(200);
    const { bookingid } = await create.json();
    const url = `${baseUrl}/booking/${bookingid}`;

    // Try to delete without the Cookie header
    const del = await request.delete(url);
    expect(del.status()).toBe(403);

    // Booking should still exist
    const read = await request.get(url, { headers: { Accept: 'application/json' } });
    expect(read.status()).toBe(200);
});