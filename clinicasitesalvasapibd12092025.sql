--
-- PostgreSQL database dump
--

-- Dumped from database version 17.5
-- Dumped by pg_dump version 17.5

-- Started on 2025-09-12 22:12:25

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 218 (class 1259 OID 24581)
-- Name: medico; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.medico (
    idmedico integer NOT NULL,
    nombres character varying(100) NOT NULL,
    especialidad character varying(200) NOT NULL,
    telefono character varying(10) NOT NULL,
    correo character varying(200) NOT NULL,
    direccion character varying(200) NOT NULL
);


ALTER TABLE public.medico OWNER TO postgres;

--
-- TOC entry 217 (class 1259 OID 24580)
-- Name: medico_idmedico_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.medico_idmedico_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.medico_idmedico_seq OWNER TO postgres;

--
-- TOC entry 4816 (class 0 OID 0)
-- Dependencies: 217
-- Name: medico_idmedico_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.medico_idmedico_seq OWNED BY public.medico.idmedico;


--
-- TOC entry 220 (class 1259 OID 24594)
-- Name: paciente; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.paciente (
    idpaciente integer NOT NULL,
    documento character varying(10) NOT NULL,
    nombres character varying(100) NOT NULL,
    telefono character varying(10) NOT NULL,
    correo character varying(200) NOT NULL,
    direccion character varying(200) NOT NULL
);


ALTER TABLE public.paciente OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 24593)
-- Name: paciente_idpaciente_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.paciente_idpaciente_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.paciente_idpaciente_seq OWNER TO postgres;

--
-- TOC entry 4817 (class 0 OID 0)
-- Dependencies: 219
-- Name: paciente_idpaciente_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.paciente_idpaciente_seq OWNED BY public.paciente.idpaciente;


--
-- TOC entry 4646 (class 2604 OID 24584)
-- Name: medico idmedico; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.medico ALTER COLUMN idmedico SET DEFAULT nextval('public.medico_idmedico_seq'::regclass);


--
-- TOC entry 4647 (class 2604 OID 24597)
-- Name: paciente idpaciente; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.paciente ALTER COLUMN idpaciente SET DEFAULT nextval('public.paciente_idpaciente_seq'::regclass);


--
-- TOC entry 4808 (class 0 OID 24581)
-- Dependencies: 218
-- Data for Name: medico; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.medico (idmedico, nombres, especialidad, telefono, correo, direccion) FROM stdin;
1	pepito perez perez	internista	3001111111	pepito@sitesalvas.com	avenida siempre viva
2	Juanito perez navaja	internista	300111112	jperez@sitesalvas.com	avenida siempre viva
\.


--
-- TOC entry 4810 (class 0 OID 24594)
-- Dependencies: 220
-- Data for Name: paciente; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.paciente (idpaciente, documento, nombres, telefono, correo, direccion) FROM stdin;
1	101	maria perez perez	300111332	maria@sitesalvas.com	avenida siempre vivas
3	103	vccccccc	300111312	xxx@sitesalvas.com	avenida siempre vivas
8	102	joselito carnaval	3219999999	carnaval@sitesalvas.com	avenida siempre viva
\.


--
-- TOC entry 4818 (class 0 OID 0)
-- Dependencies: 217
-- Name: medico_idmedico_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.medico_idmedico_seq', 4, true);


--
-- TOC entry 4819 (class 0 OID 0)
-- Dependencies: 219
-- Name: paciente_idpaciente_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.paciente_idpaciente_seq', 8, true);


--
-- TOC entry 4649 (class 2606 OID 24592)
-- Name: medico medico_correo_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.medico
    ADD CONSTRAINT medico_correo_key UNIQUE (correo);


--
-- TOC entry 4651 (class 2606 OID 24588)
-- Name: medico medico_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.medico
    ADD CONSTRAINT medico_pkey PRIMARY KEY (idmedico);


--
-- TOC entry 4653 (class 2606 OID 24590)
-- Name: medico medico_telefono_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.medico
    ADD CONSTRAINT medico_telefono_key UNIQUE (telefono);


--
-- TOC entry 4655 (class 2606 OID 24607)
-- Name: paciente paciente_correo_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.paciente
    ADD CONSTRAINT paciente_correo_key UNIQUE (correo);


--
-- TOC entry 4657 (class 2606 OID 24603)
-- Name: paciente paciente_documento_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.paciente
    ADD CONSTRAINT paciente_documento_key UNIQUE (documento);


--
-- TOC entry 4659 (class 2606 OID 24601)
-- Name: paciente paciente_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.paciente
    ADD CONSTRAINT paciente_pkey PRIMARY KEY (idpaciente);


--
-- TOC entry 4661 (class 2606 OID 24605)
-- Name: paciente paciente_telefono_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.paciente
    ADD CONSTRAINT paciente_telefono_key UNIQUE (telefono);


-- Completed on 2025-09-12 22:12:25

--
-- PostgreSQL database dump complete
--

