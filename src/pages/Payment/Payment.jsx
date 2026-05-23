import React from 'react'
import styles from './Payment.module.scss'
import Footer from '../../components/Footer'
import Subheader from '../../components/Subheader'
import Header from '../../components/Header'
import Services from '../../components/PaymentCompon/ServicesCom'
const Payment = () => {
  return (
    <>
      <Header/>
      <Subheader/>
      <main>
          <div className={styles.payment_bg}></div>
          <Services/>
      </main>
      <Footer/>
    </>
  )
}

export default Payment
