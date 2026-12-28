
document.addEventListener("DOMContentLoaded", function () {

    const menu = `
        <nav class="lotus-navigation">
            <a href="index.html">Home</a>
            <a href="about.html">About</a>
            <a href="doctors.html">Doctors</a>
            <a href="services.html">Services</a>
            <a href="appointment.html">Appointment</a>
            <a href="login.html">Login</a>
            <a href="register.html">Register</a>
            <a href="feedback.html">Feedback</a>
            <a href="contact.html">Contact</a>
            <a href="admin.html">Admin</a>
        </nav>
    `;

    const oldNav = document.querySelector("nav");

    if (oldNav) {
        oldNav.outerHTML = menu;
    } else {
        const header = document.querySelector("header");

        if (header) {
            header.insertAdjacentHTML("afterend", menu);
        }
    }

    const style = document.createElement("style");

    style.textContent = `
        .lotus-navigation {
            background: #183c43;
            padding: 18px 10px;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-wrap: wrap;
            gap: 8px;
            text-align: center;
        }

        .lotus-navigation a {
            color: white;
            text-decoration: none;
            padding: 10px 12px;
            font-weight: bold;
            border-radius: 20px;
            transition: 0.3s;
        }

        .lotus-navigation a:hover {
            background: #008f83;
            color: #ffb6d9;
        }

        @media(max-width:600px) {
            .lotus-navigation {
                gap: 4px;
            }

            .lotus-navigation a {
                font-size: 12px;
                padding: 8px;
            }
        }
    `;

    document.head.appendChild(style);

});
