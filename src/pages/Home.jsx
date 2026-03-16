import { useEffect, useState } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Link } from "react-router-dom";
import perroImage from "../assets/img/Balder.jpg";
export const Home = () => {

	const { store, dispatch } = useGlobalReducer();
	const [showModal, setShowModal] = useState(false);
	const [contactToDelete, setContactToDelete] = useState(null);

	function cargarContactos() {
		fetch("https://playground.4geeks.com/contact/agendas/wenrei/contacts")
			.then((response) => response.json())
			.then((data) => {
				console.log(data.contacts);
				dispatch({
					type: "load_contacts",
					payload: data.contacts
				});
			})
			.catch((error) => console.log(error));
	}

	useEffect(() => {
		console.log("se cargo el componente")
		cargarContactos()
	}, []);

	function deleteContact(idToDelete) {
		console.log('deleteContact' + idToDelete)
		const requestOptions = {
			method: "DELETE",
			redirect: "follow"
		};

		fetch("https://playground.4geeks.com/contact/agendas/wenrei/contacts/" + idToDelete, requestOptions)
			.then((response) => response.text())
			.then((result) => {
				console.log(result)
				cargarContactos();
			})
			.catch((error) => console.log(error));




		/* dispatch({
			type: "delete_contact",
			payload: { indexDelete: idToDelete }
		}) */
		/* console.log(store.contacts)
		store.contacts = [] */
	}

	return (
		<div className="container mt-3 mb-5">
			<div className="d-flex justify-content-end mb-3">
				<Link to="/demo">
					<button className="btn btn-success">
						Add new contact
					</button>
				</Link>
			</div>

			<ul className="list-group contact-list">
				{store && store.contacts?.map((item, index) => {
					return (
						<li
							key={index}  // React key for list items.
							className="list-group-item contact-item d-flex justify-content-between align-items-start"
						>
							<div className="contact-left d-flex">
								<div className="contact-image-wrapper">
									<img
										src={perroImage}
										alt="Teckel"
										className="contact-image"
									/>
								</div>

								<div className="contact-info-block">
									<h3 className="contact-name">{item.name}</h3>

									<p className="contact-info-line">
										<i className="fas fa-map-marker-alt me-3"></i>
										{item.address}
									</p>

									<p className="contact-info-line">
										<i className="fas fa-phone me-3"></i>
										{item.phone}
									</p>

									<p className="contact-info-line">
										<i className="fas fa-envelope me-3"></i>
										{item.email}
									</p>
								</div>
							</div>

							<div className="contact-actions">
								<button className="action-btn">
									<i className="fas fa-pencil-alt"></i>
								</button>

								<button
									className="action-btn"
									onClick={() => {
										setContactToDelete(item.id);
										setShowModal(true);
									}}
								>
									<i className="fas fa-trash"></i>
								</button>
							</div>

						</li>
					);
				})}
			</ul>

			{showModal === true && (
				<div className="modal d-block" tabIndex="-1">
					<div className="modal-dialog">
						<div className="modal-content">
							<div className="modal-header">
								<h5 className="modal-title">Are you sure?</h5>
								<button
									type="button"
									className="btn-close"
									onClick={() => setShowModal(false)}
								></button>
							</div>

							<div className="modal-body">
								<p>If you delete this contact, it will disappear forever.</p>
							</div>

							<div className="modal-footer">
								<button
									type="button"
									className="btn btn-secondary"
									onClick={() => setShowModal(false)}
								>
									Close
								</button>

								<button
									type="button"
									className="btn btn-danger"
									onClick={() => {
										deleteContact(contactToDelete);
										setShowModal(false);
									}}
								>
									Delete
								</button>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

