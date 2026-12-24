<style>
	.title-box {
		position: fixed;
		top: 50px;
		width: 100%;
		display: flex;
		justify-content: center;
	}

	h1.title {
		user-select: none;
		color: #fff;
		text-shadow: 0px 0px 4px #898989;
		font-size: 52px;
		rotate: -2deg;
		animation: title-anim 1.5s steps(4, end) infinite;
	}

	h1.title:hover {
		transform: scale(110%, 110%);
	}

	@keyframes title-anim {
		0%   { font-size: 56px; rotate: -1deg; }
		50%  { font-size: 59px; rotate: 1deg; }
		100% { font-size: 56px; rotate: -1deg; }
	}
</style>

<div class="title-box">
	<h1 class="title">Merry christmas Leo!!!!!</h1>
</div>