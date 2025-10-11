"use client";

import React from "react";

const StoreTimings = () => {
	return (
		<>
			<div className="md:w-1/2 sm:w-full w-full mt-10 mb-1">
					<h3 className="text-4xl text-center text-green-500 font-bold">Delivering in</h3>
					{/* gap-18 sm:gap-12 md:gap-24 */}
				<div className="grid md:grid-cols-6 justify-between timingboxes text-center mt-2 rounded-4 mb-4">
					{/* <div className="hidden sm:hidden md:block"></div> */}

					<div className="pt-3 flex flex-col items-center">
						<h5 className="md:text-[16pt] text-[10pt] mb-4">10 mins</h5>
						<div>
							<img className="timelogo" src="/amazon-fresh.png" />
						</div>
					</div>
					
					<div className="pt-3 flex flex-col items-center">
						<h5 className="md:text-[16pt] text-[10pt] mb-4">10 mins</h5>
						<div>
							<img className="timelogo" src="/bigbasket.png" />
						</div>
					</div>

					<div className="pt-3 flex flex-col items-center">
						<h5 className="md:text-[16pt] text-[10pt] mb-4">8 mins</h5>
						<div>
							<img className="timelogo" src="/jiomart.png" />
						</div>
					</div>

					<div className="pt-3 flex flex-col items-center">
						<h5 className="md:text-[16pt] text-[10pt] mb-4">12 mins</h5>
						<div>
							<img className="timelogo" src="/blinkit.png" />
						</div>
					</div>
					{/* <div className="hidden sm:hidden md:block"></div> */}


				</div>
			</div>
		</>
	);
};

export default StoreTimings;
