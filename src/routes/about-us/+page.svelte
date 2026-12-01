<script lang="ts">
    import { m } from "#lib/paraglide/messages.js";

    import Wrapper   from "#lib/components/Wrapper.svelte";
    import Button    from "#lib/components/Button.svelte";
    import Panel     from "#lib/components/Panel.svelte";
    import PageTitle from "#lib/components/Page-Title.svelte";
    import Socials   from "#lib/components/Socials.svelte";

    const sections = [
        {
            key: "lcl",
            header: m["pages.about.lcl.header"](),
            paragraphs: [m["pages.about.lcl.paragraphs.0"]()],
            img: {
                src: m["pages.about.lcl.img.src"](),
                alt: m["pages.about.lcl.img.alt"](),
            },
        },
        {
            key: "mission",
            header: m["pages.about.mission.header"](),
            paragraphs: [m["pages.about.mission.paragraphs.0"]()],
            img: {
                src: m["pages.about.mission.img.src"](),
                alt: m["pages.about.mission.img.alt"](),
            },
        },
        {
            key: "vision",
            header: m["pages.about.vision.header"](),
            paragraphs: [m["pages.about.vision.paragraphs.0"]()],
            img: {
                src: m["pages.about.vision.img.src"](),
                alt: m["pages.about.vision.img.alt"](),
            },
        },
    ];

    const valuesList = [
        m["pages.about.values.list.0"](),
        m["pages.about.values.list.1"](),
        m["pages.about.values.list.2"](),
        m["pages.about.values.list.3"](),
        m["pages.about.values.list.4"](),
        m["pages.about.values.list.5"](),
        m["pages.about.values.list.6"](),
        m["pages.about.values.list.7"](),
    ];

    // comma-separated person ids, see "pages.about.leadership.people.*" in messages/en.json
    const toIds = (ids: string) => ids.split(",").map((id) => id.trim()).filter(Boolean);
    const leads = toIds(m["pages.about.leadership.leads"]());
    const boardMembers = toIds(m["pages.about.leadership.board.members"]());

    // returns "" for missing optional fields (href, bio)
    const person = (id: string, field: string): string =>
        (m as unknown as Record<string, (() => string) | undefined>)[`pages.about.leadership.people.${id}.${field}`]?.() ?? "";
    // bio paragraphs are separated by line breaks ("\n") in messages/en.json
    const toParagraphs = (text: string) => text.split("\n").map((p) => p.trim()).filter(Boolean);

    // bio popup: shows the lead whose "(bio)" link was clicked
    let bioDialog: HTMLDialogElement;
    let bioPerson = $state("");
    const openBio = (id: string) => {
        bioPerson = id;
        bioDialog.showModal();
    };
    // clicks on the dimmed area outside the popup land on the <dialog> itself
    const closeOnBackdrop = (event: MouseEvent) => {
        if (event.target === bioDialog) bioDialog.close();
    };
</script>

<PageTitle title={m["pages.about.title"]()} />

<Wrapper dataTest="about-page">
    {#each sections as section, index}
        <section data-test={`about-us-${section.key}`}>
            <Panel type="plain">
                {#if index === 0}
                    <h1 class="h2">{section.header}</h1>
                {:else}
                    <h2>{section.header}</h2>
                {/if}

                {#each section.paragraphs as paragraph}
                    <p>{@html paragraph}</p>
                {/each}

                <img src={section.img.src} alt={section.img.alt} />
            </Panel>
        </section>
    {/each}

    <section data-test="about-us-values">
        <Panel type="plain">
            <h2>{m["pages.about.values.header"]()}</h2>

            <p>{m["pages.about.values.paragraphs.0"]()}</p>

            <ul class="values-list">
                {#each valuesList as value (value)}
                    <li>{value}</li>
                {/each}
            </ul>
        </Panel>
    </section>

    <section data-test="about-us-leadership">
        <Panel type="plain">
            <h2>{m["pages.about.leadership.header"]()}</h2>

            <div class="leads">
                {#each leads as lead (lead)}
                    <div class="lead">
                        <img src={person(lead, "img.src")} alt={person(lead, "name")} loading="lazy" />
                        <h3>
                            <!-- "(bio)" hangs off the right of the name so the name itself stays centered -->
                            <span class="name">
                                {#if person(lead, "href")}
                                    <a href={person(lead, "href")}>{person(lead, "name")}</a>
                                {:else}
                                    {person(lead, "name")}
                                {/if}
                                {#if person(lead, "bio")}
                                    <button
                                        class="bio-link"
                                        onclick={() => openBio(lead)}
                                        data-test={`about-us-bio-${lead}`}
                                    >
                                        {m["pages.about.leadership.bio.cta"]()}
                                    </button>
                                {/if}
                            </span>
                        </h3>
                        <p class="role">{person(lead, "role")}</p>
                    </div>
                {/each}
            </div>

            <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
            <dialog class="bio-dialog" bind:this={bioDialog} onclick={closeOnBackdrop}>
                {#if bioPerson}
                    <!-- outside .bio-content so it stays put while a long bio scrolls -->
                    <button
                        class="bio-close"
                        title={m["pages.about.leadership.bio.close"]()}
                        onclick={() => bioDialog.close()}
                        data-test="about-us-bio-close"
                    >
                        &#10005;
                    </button>
                    <div class="bio-content">
                        <img src={person(bioPerson, "img.src")} alt={person(bioPerson, "name")} />
                        <h3>{person(bioPerson, "name")}</h3>
                        <p class="role">{person(bioPerson, "role")}</p>
                        {#each toParagraphs(person(bioPerson, "bio")) as paragraph}
                            <p>{@html paragraph}</p>
                        {/each}
                    </div>
                {/if}
            </dialog>

            {#if boardMembers.length > 0}
                <h3>{m["pages.about.leadership.board.header"]()}</h3>

                <ul class="board">
                    {#each boardMembers as member (member)}
                        <li>
                            <svelte:element
                                this={person(member, "href") ? "a" : "div"}
                                href={person(member, "href") || undefined}
                                class="member"
                            >
                                <img src={person(member, "img.src")} alt={person(member, "name")} loading="lazy" />
                                {person(member, "name")}
                            </svelte:element>
                        </li>
                    {/each}
                </ul>
            {/if}
        </Panel>
    </section>

    <section data-test="about-us-social">
        <Panel>
            <h2>{m["pages.about.sm.header"]()}</h2>

            <div class="center">
                <Socials size="medium" />

                <Button href={m["pages.about.sm.donate.href"]()} arrow={true} dataTest="about-us-donate-cta">
                    {m["pages.about.sm.donate.cta"]()}
                </Button>
            </div>
        </Panel>
    </section>
</Wrapper>

<style>
    .center {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2em;
    }

    .leads {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 22em));
        justify-content: center;
        gap: 3em 4em;

        @media screen and (width < 768px) {
            grid-template-columns: 1fr;
        }
    }

    .lead {
        text-align: center;

        img {
            width: 12em;
            aspect-ratio: 1;
            object-fit: cover;
            border-radius: 50%;
        }

        h3 {
            margin: 0.5em 0 0;
        }

        .name {
            position: relative;
        }

        /* name links: purple like the heading, blue on hover */
        a {
            color: var(--color-brand-primary);

            &:hover {
                color: var(--color-link);
            }
        }

        .role {
            margin: 0.2em 0 0;
            font-style: italic;
        }
    }

    .bio-link {
        position: absolute;
        left: 100%;
        top: 50%;
        transform: translateY(-50%);
        padding: 0;
        margin-left: 0.3em;
        font-size: 0.8em;
        white-space: nowrap;
        color: var(--color-link);
        text-decoration: underline;
        background: none;
    }

    .bio-dialog {
        width: min(48em, 90vw);
        max-height: 85vh;
        padding: 0;
        overflow: hidden;
        border: none;
        border-radius: 1em;
        box-shadow: 0 0.3em 2em #0004;

        &::backdrop {
            background-color: #0008;
        }
    }

    .bio-content {
        max-height: 85vh;
        overflow-y: auto;
        padding: 2em;
        text-align: center;

        img {
            width: 10em;
            aspect-ratio: 1;
            object-fit: cover;
            border-radius: 50%;
        }

        h3 {
            margin: 0.3em 0 0;
        }

        .role {
            margin: 0.2em 0 1em;
            font-style: italic;
        }

        /* same size as the Values bullet points */
        p:not(.role) {
            margin: 0.8em 0;
            text-align: left;
            font-size: 1.2em;

            @media screen and (width < 1024px) {
                font-size: 1em;
            }
        }
    }

    .bio-close {
        position: absolute;
        top: 0.6em;
        right: 0.6em;
        width: 1.6em;
        height: 1.6em;
        font-size: 1.4em;
        border-radius: 50%;
        background-color: #ffffff;
        box-shadow: 0 0 0.4em #0003;
    }

    .board {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 2em 3em;
        padding: 0;
        list-style: none;

        .member {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.5em;
            width: 8em;
            text-align: center;
            white-space: nowrap;
        }

        /* name links: purple like the headings, blue on hover */
        a.member {
            color: var(--color-brand-primary);

            &:hover {
                color: var(--color-link);
            }
        }

        img {
            width: 100%;
            aspect-ratio: 1;
            object-fit: cover;
            border-radius: 50%;
        }
    }
</style>
