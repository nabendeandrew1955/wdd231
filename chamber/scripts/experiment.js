const companies = [
    {
        "Name": "Nabzo Electrical & Electronics LTD",
        "Address": "P.O Box 8989 Kampala",
        "phone": "+256771652048",
        "url": "//applianceworld.co.ug",
        "Description": "Deals in heavy and light power equipment as well as after sales services",
        "path": "images/camera-reels.svg",
        "membership": 3
    },
    {
        "Name": "Housing Finance Bank",
        "Address": "789 Capital Blvd ",
        "phone": "+256771888755",
        "url": "//www.housingfinance.co.ug/",
        "Description": "First incorporated as a private limited company in 1967 as Housing Finance Company Uganda Limited, carrying out business as a non-banking credit institution providing mortgage finance and also accepting savings deposits from the public. We became licensed and regulated by Bank of Uganda as a commercial Bank in 2007 to carry on business of a banking under the Financial Institutions Act and changed into a public limited liability company known as Housing Finance Bank Limited.",
        "path": "images/bank.svg",
        "membership": 2
    },

    {
        "Name": "New Master Electronics LTD",
        "Address": "Kampala, Bombo Road",
        "phone": "+256791335447",
        "url": "//lyvecity.com/@new_master_electronics/gallery",
        "Description": "Located in the bustling hub of Kampala on Ben Kiwanuka Rd, New Master Electronics stands as a trusted destination for electronic needs. With a commendable rating of 4.3 from 60 Google reviews, @new_master_electronics has earned a reputation for reliable products and attentive customer service. The store’s vibrant ambiance, marked by an array of gadgets, caters to tech enthusiasts seeking quality and variety. Customers appreciate the knowledgeable staff, who are always ready to assist and offer insightful advice. For those in Kampala, @new_master_electronics is a go-to spot for a diverse selection of electronics. #KampalaElectronics.",
        "path": "images/broadcast-pin.svg",
        "membership": 3
    },

    {
        "Name": "Green Garden Cafe`",
        "Address": "456 Kampala uganda",
        "phone": "(555) 014-5566",
        "url": "//wanderboat.ai/chat",
        "Description": "Deals in foods and beverages.",
        "path": "images/cup-hot-fill.svg",
        "membership": 1
    },
    {
        "Name": "Star Light Hotel Mbale",
        "Address": "46 Wanale Road, Mbale Uganda",
        "phone": "(555) 015-9900",
        "url": "//www.tripadvisor.com/Hotel_Review-g668276-d4823716-Reviews-Starlight_Hotel_Mbale-Mbale_Eastern_Region.html/",
        "Description": "The hotel was very tranquil with lovely well manicured gardens and a quiet space, the rooms were clean and well maintained, the food is good and the service was quick. It is an ideal hotel for those travellers that appreciate peace and quiet.",
        "path": "images/stars.svg",
        "membership": 3
    },
    {
        "Name": "Uganda Safari Travel Agency",
        "Address": "321 Media Drive",
        "phone": "(555) 012-4411",
        "url": "//treksafarisuganda.com/uganda-safari/?gad_source=1&gad_campaignid=23757584806&gbraid=0AAAABDYr0cL7lwJSnyYw4S1Etn3U7Zp5d&gclid=CjwKCAiAzp_YBhAJEiwASf8kHSSFUjc-_Y_QWjjzz7uLgRG3IXvveLf6OEX6t5Ud0hkaEqJ90MAkZxoCMjEQAvD_BwE",
        "Description": "Plan a tailor-made Uganda safari with gorilla trekking, chimpanzee tracking, and wildlife experiences across Ugandas top national parks, designed around your travel dates and preferences..",
        "path": "images/car-front-fill.svg",
        "membership": 2
    },
    {
        "Name": "Pioneer Easy Bus LTD",
        "Address": "Plot 31, Mpanga Close, Off Luthuli Lane, Bugolobi, Kampala,",
        "phone": "+256 414 373722",
        "url": "//www.246african.com/listing/pioneer-easy-bus-limited/",
        "Description": "Pioneer Easy Bus Limited is Ugandas premier bus company providing integrated passenger bus services in Greater Kampala Metropolitan Area",
        "path": "images/bus-front.svg",
        "membership": 1
    }
]

const gridContainer = document.getElementById('company-grid');
// for grid view of layout of the members

const gridbutton = document.querySelector("#grid");
const listbutton = document.querySelector("#list");
const display = document.querySelector("#article");

// Helper function to map membership numbers to labels and CSS classes
function getMembershipDetails(level) {
    switch (level) {
        case 3:
            return { label: 'Gold', className: 'badge-gold' };
        case 2:
            return { label: 'Silver', className: 'badge-silver' };
        case 1:
        default:
            return { label: 'Member', className: 'badge-member' };
    }
}



// Fetch and display the JSON data
async function loadCompanies() {
    try {
        const response = await fetch('companies.json');

        if (response.ok) {
            const companies = await response.json();
            //console.log(data); // testing only
            displayResults(companies); // uncomment when ready
        } else {
            throw Error(await response.text());
        }
    } catch (error) {
        console.log(error);
    }

    // const companies = await response.json();

    // Limit to  companies and generate HTML for each
    companies.slice(0, 7).forEach(company => {
        //          console.log(company)
        const card = document.createElement('article');
        card.className = 'grid';
        const card2 = document.createElement('section');
        const membership = getMembershipDetails(company.membership);
        const Name = document.createElement('h2');
        const Address = document.createElement('p');
        //adding futres below console
        const photo = document.createElement('img');
        photo.src = `${company.path}`;
        photo.alt = company.Name;
        photo.addEventListener('click', () => showStuff(company));
        const theTitle = document.createElement('h2');
        const thename = document.createElement('p');
        thename.innerHTML = `<strong>Name:</strong> ${company.Name}`;
        theTitle.innerHTML = `<strong>Name:</strong> ${company.Name}`;
        //build the address
        const theaddress = document.createElement('address');
        theaddress.innerHTML = `<strong>Address:</strong> ${company.Address}`;
        //Build the description element.
        const thephone = document.createElement('p');
        thephone.innerHTML = `<strong>Phone:</strong> ${company.phone}`;
        card2.appendChild(theTitle);
        card2.appendChild(photo);
        card2.appendChild(thename);
        card2.appendChild(theaddress);
        card2.appendChild(thephone);
        card.appendChild(card2);
        display.appendChild(card);

    });
}


loadCompanies();




// The following code could be written cleaner. How? We may have to simplfiy our HTMl and think about a default view.

gridbutton.addEventListener("click", () => {
    // example using arrow function
    display.classList.add("grid");
    display.classList.remove("list");
});

listbutton.addEventListener("click", showList); // example using defined function

function showList() {
    display.classList.add("list");
    display.classList.remove("grid");
}






function showStuff(company) {
    mytitle.innerHTML = company.Name;
    mydialog.showModal();
    myinfo.innerHTML = `
         <p><strong>Address:</strong> ${company.Address}</p>
         <p><strong>Phone:</strong> ${company.phone}</p>
         <p><strong>Website:</strong> <a href="${company.url}" target="_blank">${company.url}</a></p>
         <p><strong>Membership Level:</strong> ${getMembershipDetails(company.membership).label}</p>
         `;
}

const mydialog = document.querySelector("#mydialog");
const mytitle = document.querySelector("#mytitle");
const myinfo = document.querySelector("#myinfo");
const myclose = document.querySelector("#myclose");
myclose.addEventListener("click", () => {
    mydialog.close();
});

