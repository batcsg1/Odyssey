<script>
</script>

<section id="no-image">
    <span class="icon">{"\u{F0B4E}"}</span>
    <p>No image yet</p>
</section>

<style>
    #no-image {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 0.8em;
        min-height: 16em;
        width: 100%;
        background:
            radial-gradient(circle at 50% 40%, rgba(217, 189, 115, 0.07), transparent 65%),
            var(--cloth-deep, #17181f);
        border: 1px dashed #3a3c48;
    }

    .icon {
        font-size: 3em;
        color: var(--gold, #d9bd73);
        opacity: 0.6;
        animation: glow 3s ease-in-out infinite;
    }

    #no-image p {
        margin: 0;
        font-size: 0.8em;
        letter-spacing: 0.3em;
        text-transform: uppercase;
        color: var(--text-dim, #8d8b96);
    }

    @keyframes glow {
        0%, 100% { opacity: 0.4; }
        50% { opacity: 0.8; }
    }

    @media (prefers-reduced-motion: reduce) {
        .icon {
            animation: none;
        }
    }
</style>
