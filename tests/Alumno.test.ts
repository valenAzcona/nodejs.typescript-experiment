import { describe, expect, test } from "vitest";
import { Alumno } from "../src/Alumno";

describe("Alumno", () => {

  test("un alumno de 18 años debe ser mayor de edad", () => {
    // Arrange
    const alumno = new Alumno("Juan", 18);

    // Act
    const resultado = alumno.esMayorDeEdad();

    // Assert
    expect(resultado).toBe(true);
  });

  test("un alumno de 25 años debe ser mayor de edad", () => {
    const alumno = new Alumno("Ana", 25);

    expect(alumno.esMayorDeEdad()).toBe(true);
  });
  test("un alumno de 17 años no debe ser mayor de edad", () => {
    const alumno = new Alumno("Pedro", 17);

    expect(alumno.esMayorDeEdad()).toBe(false);
  });

  test("un alumno de 18 años debe tener estado mayor de edad", () => {
    // Arrange
    const alumno = new Alumno("Juan", 18);

    // Act
    const resultado = alumno.obtenerEstado();

    // Assert
    expect(resultado).toBe("Mayor de edad");
  });

  test("un alumno de 17 años debe tener estado menor de edad", () => {
    // Arrange
    const alumno = new Alumno("Pedro", 17);

    // Act
    const resultado = alumno.obtenerEstado();
 // Assert
    expect(resultado).toBe("Menor de edad");
  });

});