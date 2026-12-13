<template>
  <div id="app">
    <header class="header">
      <div class="logo-container">
        <img :src="logo" alt="NimbusCore IoT Logo" class="logo">
        <h1>{{ companyName }}</h1>
      </div>
      <nav class="nav">
        <a v-for="link in links" :key="link.id" :href="link.url" class="nav-link">{{ link.text }}</a>
      </nav>
    </header>

    <main class="main-content">
      <section class="hero">
        <div class="hero-content">
          <h2>Expert IoT & AWS Solutions</h2>
          <p class="subtitle">Building scalable, secure cloud-connected IoT systems</p>
          <button class="cta-button" @click="scrollToContact">Get in Touch</button>
        </div>
        <div class="hero-image">
          <img src="./assets/iot-illustration.svg" alt="IoT Network Illustration">
        </div>
      </section>

      <section class="services" id="services">
        <h2>Our Services</h2>
        <div class="service-cards">
          <div v-for="service in services" :key="service.id" class="service-card">
            <div class="service-icon">
              <i :class="service.icon"></i>
            </div>
            <h3>{{ service.title }}</h3>
            <p>{{ service.description }}</p>
          </div>
        </div>
      </section>

      <section class="about" id="about">
        <h2>About NimbusCore IoT</h2>
        <p>We specialize in designing and implementing robust IoT solutions leveraging AWS cloud services. Our team brings years of experience in API development, device management, and data processing at scale.</p>
        <div class="tech-stack">
          <h3>Our Technology Stack</h3>
          <div class="tech-icons">
            <i v-for="tech in technologies" :key="tech" class="tech-icon" :class="tech.icon" :title="tech.name"></i>
          </div>
        </div>
      </section>

      <section class="contact" id="contact">
        <h2>Contact Us</h2>
        <form @submit.prevent="submitForm" class="contact-form">
          <div class="form-group">
            <label for="name">Name</label>
            <input type="text" id="name" v-model="form.name" required>
          </div>
          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" v-model="form.email" required>
          </div>
          <div class="form-group">
            <label for="message">Message</label>
            <textarea id="message" v-model="form.message" required></textarea>
          </div>
          <button type="submit" class="submit-button">Send Message</button>
        </form>
      </section>
    </main>

    <footer class="footer">
      <div class="footer-content">
        <div class="footer-logo">
          <img :src="logo" alt="NimbusCore IoT Logo" class="footer-logo-img">
          <h3>{{ companyName }}</h3>
        </div>
        <div class="footer-links">
          <h4>Quick Links</h4>
          <a v-for="link in links" :key="link.id" :href="link.url" class="footer-link">{{ link.text }}</a>
        </div>
        <div class="footer-contact">
          <h4>Contact Info</h4>
          <p><i class="fas fa-envelope"></i> contact@nimbuscoreiot.com</p>
          <p><i class="fas fa-phone"></i> (555) 123-4567</p>
        </div>
      </div>
      <div class="copyright">
        <p>&copy; {{ new Date().getFullYear() }} {{ companyName }}. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      companyName: 'NimbusCore IoT',
      logo: require('./assets/logo.svg'),
      links: [
        { id: 1, text: 'Home', url: '#home' },
        { id: 2, text: 'Services', url: '#services' },
        { id: 3, text: 'About', url: '#about' },
        { id: 4, text: 'Contact', url: '#contact' }
      ],
      services: [
        {
          id: 1,
          title: 'IoT API Development',
          description: 'Custom API solutions for your IoT devices with secure authentication and scalable architecture.',
          icon: 'fas fa-code'
        },
        {
          id: 2,
          title: 'AWS Cloud Integration',
          description: 'Full integration with AWS IoT Core, Lambda, DynamoDB, and other AWS services.',
          icon: 'fas fa-cloud'
        },
        {
          id: 3,
          title: 'Device Management',
          description: 'Remote monitoring, firmware updates, and device provisioning at scale.',
          icon: 'fas fa-microchip'
        },
        {
          id: 4,
          title: 'Data Analytics',
          description: 'Real-time processing and visualization of IoT data streams.',
          icon: 'fas fa-chart-line'
        }
      ],
      technologies: [
        { name: 'AWS IoT Core', icon: 'fab fa-aws' },
        { name: 'Node.js', icon: 'fab fa-node-js' },
        { name: 'Vue.js', icon: 'fab fa-vuejs' },
        { name: 'Python', icon: 'fab fa-python' },
        { name: 'Docker', icon: 'fab fa-docker' },
        { name: 'Linux', icon: 'fab fa-linux' }
      ],
      form: {
        name: '',
        email: '',
        message: ''
      }
    }
  },
  methods: {
    scrollToContact() {
      const element = document.getElementById('contact');
      element.scrollIntoView({ behavior: 'smooth' });
    },
    submitForm() {
      // In a real app, you would connect to your backend here
      alert(`Thank you, ${this.form.name}! We'll contact you soon at ${this.form.email}.`);
      this.form = { name: '', email: '', message: '' };
    }
  }
}
</script>

<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css');

:root {
  --primary-color: #2c3e50;
  --secondary-color: #42b983;
  --accent-color: #3498db;
  --light-color: #f8f9fa;
  --dark-color: #343a40;
  --text-color: #2c3e50;
  --text-light: #6c757d;
  --shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  --transition: all 0.3s ease;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Poppins', sans-serif;
  line-height: 1.6;
  color: var(--text-color);
  background-color: var(--light-color);
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.header {
  background-color: white;
  box-shadow: var(--shadow);
  padding: 1rem 2rem;
  position: fixed;
  width: 100%;
  top: 0;
  z-index: 1000;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .logo-container {
    display: flex;
    align-items: center;

    .logo {
      height: 50px;
      margin-right: 1rem;
    }

    h1 {
      font-size: 1.5rem;
      color: var(--primary-color);
    }
  }

  .nav {
    display: flex;

    .nav-link {
      margin-left: 2rem;
      text-decoration: none;
      color: var(--text-color);
      font-weight: 500;
      transition: var(--transition);

      &:hover {
        color: var(--secondary-color);
      }
    }
  }
}

.main-content {
  flex: 1;
  padding-top: 80px;
}

.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
  color: white;

  .hero-content {
    max-width: 600px;

    h2 {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .subtitle {
      font-size: 1.2rem;
      margin-bottom: 2rem;
      opacity: 0.9;
    }
  }

  .hero-image {
    img {
      max-width: 500px;
      width: 100%;
    }
  }

  .cta-button {
    background-color: var(--secondary-color);
    color: white;
    border: none;
    padding: 0.8rem 1.5rem;
    font-size: 1rem;
    border-radius: 5px;
    cursor: pointer;
    transition: var(--transition);
    font-weight: 500;

    &:hover {
      background-color: darken(#42b983, 10%);
      transform: translateY(-2px);
    }
  }
}

.services {
  padding: 4rem 2rem;
  background-color: white;

  h2 {
    text-align: center;
    margin-bottom: 3rem;
    font-size: 2rem;
    color: var(--primary-color);
  }

  .service-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    max-width: 1200px;
    margin: 0 auto;
  }

  .service-card {
    background-color: var(--light-color);
    border-radius: 8px;
    padding: 2rem;
    text-align: center;
    transition: var(--transition);
    box-shadow: var(--shadow);

    &:hover {
      transform: translateY(-5px);
    }

    .service-icon {
      font-size: 2.5rem;
      color: var(--secondary-color);
      margin-bottom: 1rem;
    }

    h3 {
      margin-bottom: 1rem;
      color: var(--primary-color);
    }

    p {
      color: var(--text-light);
    }
  }
}

.about {
  padding: 4rem 2rem;
  background-color: var(--light-color);
  text-align: center;

  h2 {
    margin-bottom: 2rem;
    font-size: 2rem;
    color: var(--primary-color);
  }

  p {
    max-width: 800px;
    margin: 0 auto 2rem;
  }

  .tech-stack {
    margin-top: 3rem;

    h3 {
      margin-bottom: 1.5rem;
    }

    .tech-icons {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 2rem;

      .tech-icon {
        font-size: 3rem;
        color: var(--primary-color);
        transition: var(--transition);

        &:hover {
          color: var(--secondary-color);
          transform: scale(1.1);
        }
      }
    }
  }
}

.contact {
  padding: 4rem 2rem;
  background-color: white;

  h2 {
    text-align: center;
    margin-bottom: 3rem;
    font-size: 2rem;
    color: var(--primary-color);
  }

  .contact-form {
    max-width: 600px;
    margin: 0 auto;
    background-color: var(--light-color);
    padding: 2rem;
    border-radius: 8px;
    box-shadow: var(--shadow);
  }

  .form-group {
    margin-bottom: 1.5rem;

    label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
    }

    input, textarea {
      width: 100%;
      padding: 0.8rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-family: inherit;
      transition: var(--transition);

      &:focus {
        outline: none;
        border-color: var(--secondary-color);
        box-shadow: 0 0 0 2px rgba(66, 185, 131, 0.2);
      }
    }

    textarea {
      min-height: 150px;
      resize: vertical;
    }
  }

  .submit-button {
    background-color: var(--secondary-color);
    color: white;
    border: none;
    padding: 0.8rem 1.5rem;
    font-size: 1rem;
    border-radius: 5px;
    cursor: pointer;
    transition: var(--transition);
    font-weight: 500;
    width: 100%;

    &:hover {
      background-color: darken(#42b983, 10%);
    }
  }
}

.footer {
  background-color: var(--primary-color);
  color: white;
  padding: 3rem 2rem 1rem;

  .footer-content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    max-width: 1200px;
    margin: 0 auto 2rem;
  }

  .footer-logo {
    img {
      height: 40px;
      margin-bottom: 1rem;
    }

    h3 {
      margin-bottom: 1rem;
    }
  }

  .footer-links {
    h4 {
      margin-bottom: 1.5rem;
    }

    .footer-link {
      display: block;
      margin-bottom: 0.8rem;
      color: #ddd;
      text-decoration: none;
      transition: var(--transition);

      &:hover {
        color: var(--secondary-color);
      }
    }
  }

  .footer-contact {
    h4 {
      margin-bottom: 1.5rem;
    }

    p {
      margin-bottom: 1rem;
      display: flex;
      align-items: center;

      i {
        margin-right: 0.8rem;
        color: var(--secondary-color);
      }
    }
  }

  .copyright {
    text-align: center;
    padding-top: 2rem;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 0.9rem;
    color: #aaa;
  }
}

@media (max-width: 768px) {
  .header {
    flex-direction: column;
    padding: 1rem;

    .logo-container {
      margin-bottom: 1rem;
    }

    .nav {
      .nav-link {
        margin: 0 1rem;
      }
    }
  }

  .hero {
    flex-direction: column;
    text-align: center;
    padding: 2rem 1rem;

    .hero-content {
      margin-bottom: 2rem;
    }
  }

  .services {
    padding: 2rem 1rem;
  }

  .about, .contact {
    padding: 2rem 1rem;
  }
}
</style>