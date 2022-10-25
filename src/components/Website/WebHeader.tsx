import React from 'react';


class WebHeader extends React.Component<any, any> {
	render() {
		return (
			<>
				<nav id="main_nav" className="navbar navbar-expand-lg navbar-light bg-white shadow">
					<div className="container d-flex justify-content-between align-items-center">
						<a className="navbar-brand h1" href="/">
							<img src={'/svg/fulllogo.png'} alt='logo' height={50} width={50}/>
							<span className="text-dark h4">Undash-</span>
							<span className="text-primary h4">cop</span>
						</a>
						<button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbar-toggler-success" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
							<span className="navbar-toggler-icon"></span>
						</button>

						<div className="align-self-center collapse navbar-collapse flex-fill  d-lg-flex justify-content-lg-between" id="navbar-toggler-success">
							<div className="flex-fill mx-xl-5 mb-2">
								<ul className="nav navbar-nav d-flex justify-content-between mx-xl-5 text-center text-dark">
									<li className="nav-item">
										<a className="nav-link btn-outline-primary rounded-pill px-3" href="/">Home</a>
									</li>
									<li className="nav-item">
										<a className="nav-link btn-outline-primary rounded-pill px-3" href="/about">About</a>
									</li>
									<li className="nav-item">
										<a className="nav-link btn-outline-primary rounded-pill px-3" href="/work">Work</a>
									</li>
									<li className="nav-item">
										<a className="nav-link btn-outline-primary rounded-pill px-3" href="/products">Products</a>
									</li>
									<li className="nav-item">
										<a className="nav-link btn-outline-primary rounded-pill px-3" href="/pricing">Pricing</a>
									</li>
									<li className="nav-item">
										<a className="nav-link btn-outline-primary rounded-pill px-3" href="/contact">Contact</a>
									</li>
								</ul>
							</div>
							<div className="navbar align-self-center d-flex">
								<a className="nav-link" href="/ui"><i className='bx bx-user-circle bx-sm text-primary'></i></a>
							</div>
						</div>
					</div>
				</nav>
			</>
		);
	}
}

export default WebHeader;
