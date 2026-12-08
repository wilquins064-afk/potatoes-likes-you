
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap');

:root {
  --cream: #FFF8EB;
    --light-potato: #F4D49B;
      --caramel: #A9602C;
        --dark-brown: #49321F;
          --white: #FFFFFF;
          }

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  scroll-behavior: smooth;
}


body {
  font-family: 'DM Sans', Arial, sans-serif;
  background: var(--cream);
  color: var(--dark-brown);
}

header {
  background: #fff;
  padding: 18px 7%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

.logo {
  display: flex;
    align-items: center;
      gap: 12px
      }

      .brand-icon {
        width: 52px;
          height: 52px;
            background: var(--light-potato);
              border-radius: 50%;
                display: flex;
                  align-items: center;
                    justify-content: center;
                      font-size: 29px;
                        border: 2px solid #E8BD78;
                        }

                        .brand-text {
                          display: flex;
                            flex-direction: column;
                              gap: 4px;
                              }

                              .brand-name {
                                font-family: 'Playfair Display', serif;
                                  font-size: 21px;
                                    font-weight: 800;
                                      color: var(--dark-brown);
                                      }

                                      .brand-tagline {
                                        font-size: 10px;
                                          color: var(--caramel);
                                            letter-spacing: 0.5px;
                                            }



nav {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

nav a {
  text-decoration: none;
  color: #49321f;
  font-weight: bold;
  font-size: 14px;
}

nav a:hover {
  color: #e69a35;
}

.hero {
  background: #f9e4bd;
  padding: 75px 8%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
  min-height: 400px;
}

.hero-content {
  max-width: 550px;
}

.welcome {
  color: #bd792b;
  font-size: 13px;
  font-weight: bold;
  letter-spacing: 2px;
  margin-bottom: 15px;
}

.hero h1 {
  font-family: 'Playfair Display', serif;
    font-size: clamp(35px, 6vw, 55px);
      font-weight: 800;
        margin-bottom: 20px;
          line-height: 1.15;
          }


.hero-content > p:not(.welcome) {
  line-height: 1.7;
  margin-bottom: 25px;
}

.main-button {
  display: inline-block;
  background: #a96125;
  color: white;
  text-decoration: none;
  padding: 14px 22px;
  border-radius: 30px;
  font-weight: bold;
}

.main-button:hover {
  background: #754018;
}

.potato-image {
  font-size: clamp(90px, 18vw, 180px);
}

.menu {
  padding: 65px 7%;
  text-align: center;
}

.menu h2,
.about h2,
.contact h2,
.cart h2 {
  font-size: 32px;
  margin-bottom: 15px;
}

.section-description {
  color: #806c59;
  margin-bottom: 35px;
}

.products {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
  margin-top: 30px;
}

.product-card {
  background: white;
  padding: 25px 18px;
  border-radius: 18px;
  box-shadow: 0 4px 15px #00000010;
}


.product-image {
  width: 100%;
    height: 210px;
      overflow: hidden;
        border-radius: 15px;
          margin-bottom: 18px;
            background: #FFF0D7;
              padding: 0;
              }

              .product-image img {
                width: 100%;
                  height: 100%;
                    object-fit: cover;
                      display: block;
                        transition: transform 0.4s ease;
                        }

                        .product-card:hover .product-image img {
                          transform: scale(1.07);
                          }
                          

.product-card h3 {
  margin-bottom: 12px;
}

.product-card p {
  color: #806c59;
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 15px;
}

.product-card strong {
  display: block;
  color: #a96125;
  font-size: 20px;
  margin-bottom: 15px;
}

button {
  background: #a96125;
  color: white;
  border: none;
  padding: 12px 18px;
  border-radius: 25px;
  cursor: pointer;
  font-weight: bold;
}

button:hover {
  background: #754018;
}

.about {
  background: #f9e4bd;
  padding: 65px 10%;
  text-align: center;
}

.about p {
  max-width: 650px;
  margin: auto;
  line-height: 1.8;
}

.cart {
  padding: 55px 8%;
  text-align: center;
}

.cart ul {
  list-style: none;
  margin: 20px 0;
  line-height: 2;
}

.cart h3 {
  margin: 15px;
}

.contact {
  background: #fff0d7;
  padding: 55px 8%;
  text-align: center;
}

.contact p {
  margin: 12px 0;
}

footer {
  background: #49321f;
  color: white;
  text-align: center;
  padding: 25px;
  font-size: 13px;
  line-height: 2;
}

@media (max-width: 650px) {
  header {
    flex-direction: column;
  }

  nav {
    justify-content: center;
    gap: 12px;
  }

  .hero {
    flex-direction: column;
    text-align: center;
    padding: 55px 7%;
  }

  .products {
    grid-template-columns: 1fr;
  }

  .menu h2,
  .about h2,
  .contact h2,
  .cart h2 {
    font-size: 27px;
  }
}

/* Brand styling improvements */

header {
  background: var(--white);
    padding: 16px 7%;
      box-shadow: 0 3px 12px #49321F0D;
      }

      nav a {
        transition: color 0.3s ease;
        }

        nav a:hover {
          color: var(--caramel);
          }

          .main-button,
          button {
            background: var(--caramel);
              transition: all 0.3s ease;
              }

              .main-button:hover,
              button:hover {
                background: var(--dark-brown);
                  transform: translateY(-2px);
                  }

                  .product-card {
                    border: 1px solid #F0E2CC;
                      transition: transform 0.3s ease,
                                    box-shadow 0.3s ease;
                                    }

                                    .product-card:hover {
                                      transform: translateY(-5px);
                                        box-shadow: 0 10px 25px #49321F18;
                                        }

                                        footer {
                                          background: var(--dark-brown);
                                          }

                                          @media (max-width: 480px) {
                                            .brand-name {
                                                font-size: 17px;
                                                  }

                                                    .brand-tagline {
                                                        font-size: 9px;
                                                          }

                                                            .brand-icon {
                                                                width: 44px;
                                                                    height: 44px;
                                                                        font-size: 24px;
                                                                          }
                                                                          }


/* CHECKOUT SECTION */

.checkout {
  background: #FFF1D8;
    padding: 65px 8%;
    }

    .checkout-heading {
      text-align: center;
        margin-bottom: 35px;
        }

        .checkout-heading h2 {
          font-family: 'Playfair Display', serif;
            font-size: 32px;
              margin-bottom: 12px;
              }

              .checkout-heading > p:last-child {
                color: #806C59;
                }

                #order-form {
                  background: white;
                    max-width: 600px;
                      margin: auto;
                        padding: 30px;
                          border-radius: 20px;
                            box-shadow: 0 5px 20px #49321F12;
                            }

                            #order-form label {
                              display: block;
                                font-weight: bold;
                                  margin: 18px 0 8px;
                                  }

                                  #order-form input,
                                  #order-form select,
                                  #order-form textarea {
                                    width: 100%;
                                      padding: 13px;
                                        border: 1px solid #E8D8C2;
                                          border-radius: 10px;
                                            font-family: inherit;
                                              font-size: 14px;
                                                background: #FFFCF6;
                                                  color: #49321F;
                                                  }

                                                  #order-form input:focus,
                                                  #order-form select:focus,
                                                  #order-form textarea:focus {
                                                    outline: 2px solid #D9A35E;
                                                      border-color: #A9602C;
                                                      }

                                                      #order-form textarea {
                                                        resize: vertical;
                                                        }

                                                        .checkout-total {
                                                          display: flex;
                                                            justify-content: space-between;
                                                              align-items: center;
                                                                border-top: 1px solid #E8D8C2;
                                                                  margin-top: 25px;
                                                                    padding-top: 20px;
                                                                      font-size: 20px;
                                                                        font-weight: bold;
                                                                        }

                                                                        .checkout-total strong {
                                                                          color: #A9602C;
                                                                          }

                                                                          .place-order {
                                                                            width: 100%;
                                                                              margin-top: 22px;
                                                                                padding: 16px;
                                                                                  font-size: 16px;
                                                                                    border-radius: 12px;
                                                                                    }

                                                                                    #order-confirmation {
                                                                                      max-width: 600px;
                                                                                        margin: 25px auto 0;
                                                                                          background: white;
                                                                                            border: 2px solid #D9A35E;
                                                                                              padding: 25px;
                                                                                                border-radius: 15px;
                                                                                                  line-height: 1.8;
                                                                                                    overflow-wrap: anywhere;
                                                                                                    }

                                                                                                    #order-confirmation h3 {
                                                                                                      color: #A9602C;
                                                                                                        margin-bottom: 12px;
                                                                                                        }

                                                                                                        @media (max-width: 600px) {
                                                                                                          .checkout {
                                                                                                              padding: 45px 5%;
                                                                                                                }

                                                                                                                  #order-form {
                                                                                                                      padding: 20px;
                                                                                                                        }
                                                                                                                        }


                                                                 /* IMPROVED MOBILE RESPONSIVENESS */

                                                                 @media screen and (max-width: 800px) {

                                                                   header {
                                                                       flex-direction: column;
                                                                           gap: 15px;
                                                                               padding: 15px;
                                                                                 }

                                                                                   nav {
                                                                                       justify-content: center;
                                                                                           flex-wrap: wrap;
                                                                                             }

                                                                                               .hero {
                                                                                                   flex-direction: column;
                                                                                                       text-align: center;
                                                                                                           padding: 45px 20px;
                                                                                                             }

                                                                                                           #order-confirmation {
                                                                                                              white-space: pre-line;
                                                                                                                line-height: 1.9;
                                                                                                                  text-align: left;
                                                                                                                  }
                                                                                                           }    .hero-content {
                                                                                                                   max-width: 100%;
                                                                                                                     }

                                                                                                                       .hero h1 {
                                                                                                                           font-size: 36px;
                                                                                                                             }

                                                                                                                               .products {
                                                                                                                                   grid-template-columns: 1fr;
                                                                                                                                       max-width: 420px;
                                                                                                                                           margin: 30px auto;
                                                                                                                                             }

                                                                                                                                               .product-card {
                                                                                                                                                   width: 100%;
                                                                                                                                                     }

                                                                                                                                                       .product-image {
                                                                                                                                                           height: 230px;
                                                                                                                                                             }

                                                                                                                                                               .about,
                                                                                                                                                                 .contact {
                                                                                                                                                                     padding: 45px 20px;
                                                                                                                                                                       }

                                                                                                                                                                         .cart {
                                                                                                                                                                             padding: 40px 20px;
                                                                                                                                                                               }

                                                                                                                                                                               }
                                                                                                                                                                                                                                      
