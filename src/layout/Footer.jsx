import React from 'react'
import footerIcon from "../assets/icons/logo-footer.svg"
import fbIcon from "../assets/icons/fb.svg"
import networkIcon from "../assets/icons/network.svg"
import twitter from "../assets/icons/twitter.svg"
import footerNavIcon from "../assets/icons/footer-nav.svg"

const Footer = () => {
  return (
    <div className="footer-bg py-20">
      <div className="footer-container">
        <div className="grid grid-cols-12">
          <div className="col-span-4">
            <div className="text-center">
              <div className="flex justify-center pb-10">
                <img className="cursor-pointer" src={footerIcon} alt="" />
              </div>

              <p className="text-white text-xs">copyright © 2020 | NBC NEWS</p>
            </div>
          </div>
          <div className="col-span-4">
            <ul className="text-white">
              <li className="cursor-pointer">Privacy Policy </li>
              <li className="cursor-pointer">Do not sell my personal info</li>
              <li className="cursor-pointer">Terms of Service</li>
              <li className="cursor-pointer">nbcnews.com Site Map</li>
            </ul>
          </div>
          <div className="col-span-4">
            <ul className="flex text-white justify-end gap-10">
              <li className="cursor-pointer">About</li>
              <li className="cursor-pointer">Contact</li>
              <li className="cursor-pointer">Careers</li>
              <li className="cursor-pointer">Coupons</li>
            </ul>
            <ul className="flex col-items-end gap-10 pt-16 justify-end">
              <li className="cursor-pointer">
                <img src={networkIcon} alt="" />
              </li>
              <li className="cursor-pointer">
                <img src={twitter} alt="" />
              </li>
              <li className="cursor-pointer">
                <img src={footerNavIcon} alt="" />
              </li>
              <li className="cursor-pointer">
                <img src={fbIcon} alt="" />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer
