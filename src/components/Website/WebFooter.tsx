import React from 'react';
import _ from 'lodash';

import config from 'config/webConfig';


class WebFooter extends React.Component<any, any> {
	render() {
		return (
			<>
				{/* <!-- Start Footer --> */}
				<footer className="bg-secondary pt-4">
					<div className="container">
						<div className="row py-4">
							<div className="col-lg-3 col-12 align-left">
								<a className="navbar-brand" href="/">
									<img src={'/svg/fulllogo.png'} alt='logo' height={30} width={30}/>
									<span className="text-light h5"> Undash-</span>
									<span className="text-light h5 semi-bold-600">Cop</span>
								</a>
								{!_.isEmpty(_.get(config, 'TagLine')) && <p className="text-light my-lg-4 my-2">
									{_.get(config, 'TagLine')}
								</p>}
								<ul className="list-inline footer-icons light-300">
									{!_.isEmpty(_.get(config, 'SocialMediaHandle.facebook', '')) && <li className="list-inline-item m-0">
										<a className="text-light" target="blank" href={_.get(config, 'SocialMediaHandle.facebook')} >
											<i className='bx bxl-facebook-square bx-md'></i>
										</a>
									</li>}
									{!_.isEmpty(_.get(config, 'SocialMediaHandle.linkedin', '')) && <li className="list-inline-item m-0">
										<a className="text-light" target="blank" href={_.get(config, 'SocialMediaHandle.linkedin')}>
											<i className='bx bxl-linkedin-square bx-md'></i>
										</a>
									</li>}
									{!_.isEmpty(_.get(config, 'SocialMediaHandle.whatsapp', '')) && <li className="list-inline-item m-0">
										<a className="text-light" target="blank" href={_.get(config, 'SocialMediaHandle.whatsapp')}>
											<i className='bx bxl-whatsapp-square bx-md'></i>
										</a>
									</li>}
									{!_.isEmpty(_.get(config, 'SocialMediaHandle.twitter', '')) && <li className="list-inline-item m-0">
										<a className="text-light" target="blank" href={_.get(config, 'SocialMediaHandle.twitter')}>
											<i className='bx bxl-twitter bx-md' ></i>
										</a>
									</li>}
									{!_.isEmpty(_.get(config, 'SocialMediaHandle.instagram', '')) && <li className="list-inline-item m-0">
										<a className="text-light" target="blank" href={_.get(config, 'SocialMediaHandle.instagram')}>
											<i className='bx bxl-instagram bx-md' ></i>
										</a>
									</li>}
									{!_.isEmpty(_.get(config, 'SocialMediaHandle.flickr', '')) && <li className="list-inline-item m-0">
										<a className="text-light" target="blank" href={_.get(config, 'SocialMediaHandle.flickr')}>
											<i className='bx bxl-flickr bx-md'></i>
										</a>
									</li>}
									{!_.isEmpty(_.get(config, 'SocialMediaHandle.medium', '')) && <li className="list-inline-item m-0">
										<a className="text-light" target="blank" href={_.get(config, 'SocialMediaHandle.medium')}>
											<i className='bx bxl-medium-square bx-md' ></i>
										</a>
									</li>}
									{!_.isEmpty(_.get(config, 'SocialMediaHandle.github', '')) && <li className="list-inline-item m-0">
										<a className="text-light" target="blank" href={_.get(config, 'SocialMediaHandle.github')}>
											<i className='bx bxl-github bx-md' ></i>
										</a>
									</li>}
								</ul>
							</div>

							<div className="col-lg-3 col-md-4 my-sm-0 mt-4">
								<h3 className="h4 pb-lg-3 text-light light-300">Our Company</h3>
								<ul className="list-unstyled text-light light-300">
									<li className="pb-2">
										<i className='bx-fw bx bxs-chevron-right bx-xs'></i><a className="text-decoration-none text-light" href="/">Home</a>
									</li>
									<li className="pb-2">
										<i className='bx-fw bx bxs-chevron-right bx-xs'></i><a className="text-decoration-none text-light py-1" href="/about">About Us</a>
									</li>
									<li className="pb-2">
										<i className='bx-fw bx bxs-chevron-right bx-xs'></i><a className="text-decoration-none text-light py-1" href="/news">News</a>
									</li>
									<li className="pb-2">
										<i className='bx-fw bx bxs-chevron-right bx-xs'></i><a className="text-decoration-none text-light py-1" href="/career">Career</a>
									</li>
									<li className="pb-2">
										<i className='bx-fw bx bxs-chevron-right bx-xs'></i><a className="text-decoration-none text-light py-1" href="/contact">Contact</a>
									</li>
									<li className="pb-2">
										<i className='bx-fw bx bxs-chevron-right bx-xs'></i><a className="text-decoration-none text-light py-1" href="/privacy-policy">Privacy</a>
									</li>
									<li className="pb-2">
										<i className='bx-fw bx bxs-chevron-right bx-xs'></i><a className="text-decoration-none text-light py-1" href="/terms-and-conditions">Terms and conditions</a>
									</li>
								</ul>
							</div>

							<div className="col-lg-3 col-md-4 my-sm-0 mt-4">
								<h2 className="h4 pb-lg-3 text-light light-300">Our Works</h2>
								<ul className="list-unstyled text-light light-300">
									{
										_.map(_.get(config, 'works', []), (val, key) => (<li className="pb-2" key={key}>
											<i className='bx-fw bx bxs-chevron-right bx-xs'></i><a className="text-decoration-none text-light py-1" href={_.get(val, 'path', '#')}>{_.get(val, 'title', '')}</a>
										</li>)
										)
									}
								</ul>
							</div>

							<div className="col-lg-3 col-md-4 my-sm-0 mt-4">
								<h2 className="h4 pb-lg-3 text-light light-300">For Client</h2>
								<ul className="list-unstyled text-light light-300">
									{!_.isEmpty(_.get(config, 'ContactInfo.phone', '')) && <li className="pb-2">
										<i className='bx-fw bx bx-phone bx-xs'></i><a className="text-decoration-none text-light py-1" href={`tel:${_.get(config, 'ContactInfo.phone', '')}`}>{_.get(config, 'ContactInfo.phone', '')}</a>
									</li>}
									{!_.isEmpty(_.get(config, 'ContactInfo.email', '')) && <li className="pb-2">
										<i className='bx-fw bx bx-mail-send bx-xs'></i><a className="text-decoration-none text-light py-1" href={`mailto:${_.get(config, 'ContactInfo.email', '')}`}>{_.get(config, 'ContactInfo.email', '')}</a>
									</li>}
								</ul>
							</div>

						</div>
					</div>

					<div className="w-100 bg-primary py-3">
						<div className="container">
							<div className="row pt-2">
								<div className="col-lg-6 col-sm-12">
									<p className="text-lg-start text-center text-light light-300">
										© Copyright 2022 Undash-cop Private Limited. All Rights Reserved.
									</p>
								</div>
								<div className="col-lg-6 col-sm-12">
									<p className="text-lg-end text-center text-light light-300">
										Designed by <a rel="sponsored" className="text-decoration-none text-light" href="https://sumankn.undash-cop.com/" target="blank"><strong>Suman KN</strong></a>
									</p>
								</div>
							</div>
						</div>
					</div>
				</footer>
			</>
		);
	}
}

export default WebFooter;
