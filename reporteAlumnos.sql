SELECT
    al.idAlumno,
    al.matricula,
    CONCAT(al.apPaterno, ' ', al.apMaterno, ' ', al.nombres) AS Alumno,

    ca.idAsignatura,
    m.nombre AS Materia,
    m.clave,

    CONCAT(p.tituloAbrev,' ',p.apellidos,' ',p.nombres) AS Profesor,


    chgo.ordinario AS CalificacionOrdinario,


    cha.acreditacion AS CalificacionRecursamiento,

    COUNT(DISTINCT fc.idFechaClase) AS TotalClases,

    COUNT(DISTINCT pl.idFechaClase) +
    COUNT(DISTINCT jf.idFechaClase) AS AsistenciasTotales,

    ROUND(
        (
            (
                COUNT(DISTINCT pl.idFechaClase) +
                COUNT(DISTINCT jf.idFechaClase)
            ) * 100.0
        ) / NULLIF(COUNT(DISTINCT fc.idFechaClase),0)
    ,2) AS PorcentajeAsistencia

FROM alumnos al

INNER JOIN alumno_cicloescolar ac
    ON ac.idAlumno = al.idAlumno
    AND ac.idPeriodo = 52
    AND (
        ac.movimiento IS NULL
        OR ac.movimiento NOT IN ('Baja','BajaDefini')
    )

INNER JOIN horarios h
    ON h.idAulaCarga = ac.idAula

INNER JOIN cargas_academicas ca
    ON ca.idCarga = h.idCargaAcademica
    AND ca.idPeriodo = 52

INNER JOIN asignaturas a
    ON a.idAsignatura = ca.idAsignatura

INNER JOIN materias m
    ON m.idMateria = a.idMateria

INNER JOIN profesores p
    ON p.idProfesor = ca.idProfesor


LEFT JOIN cargas_historial_global_ordinarios chgo
    ON chgo.idAlumno = al.idAlumno
    AND chgo.idAsignatura = ca.idAsignatura
    AND chgo.idPeriodo = 52


LEFT JOIN cargas_historial_global_acreditacion cha
    ON cha.idAlumno = al.idAlumno
    AND cha.idAsignatura = ca.idAsignatura
    AND cha.idPeriodo = 52


LEFT JOIN fechaclase fc
    ON fc.idPeriodo = ca.idPeriodo
    AND fc.idAsignatura = ca.idAsignatura
    AND fc.idProfesor = ca.idProfesor
    AND fc.idAula = ac.idAula


LEFT JOIN paselista pl
    ON pl.idFechaClase = fc.idFechaClase
    AND pl.idAlumno = al.idAlumno


LEFT JOIN justificaciones j
    ON j.idAlumno = al.idAlumno
    AND j.idPeriodo = 52
    AND j.atendio > 0

LEFT JOIN fechaclase jf
    ON FIND_IN_SET(jf.fechaClase, REPLACE(j.fechasJust, ',', ',')) > 0
    AND jf.idFechaClase = fc.idFechaClase

WHERE
(
    al.matricula LIKE '2420%'
)

AND ca.idAsignatura NOT IN
(
    71,72,73,74,75,76,77,78,79,80,
    81,87,88,102,103,160,162,163,
    164,211
)

GROUP BY
    al.idAlumno,
    ca.idAsignatura

HAVING
    COUNT(DISTINCT fc.idFechaClase) > 0

    AND
    ROUND(
        (
            (
                COUNT(DISTINCT pl.idFechaClase) +
                COUNT(DISTINCT jf.idFechaClase)
            ) * 100.0
        ) / COUNT(DISTINCT fc.idFechaClase)
    ,2) < 80

ORDER BY
    Alumno,
    Materia
