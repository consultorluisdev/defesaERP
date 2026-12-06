using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace DefesaCivil.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddOcorrenciaHistorico : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "ocorrencias_historico",
                columns: table => new
                {
                    id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    ocorrencia_id = table.Column<int>(type: "integer", nullable: false),
                    numero_protocolo = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    acao = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    usuario_id = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    usuario = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    data_hora_utc = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    alteracoes_json = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ocorrencias_historico", x => x.id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_ocorrencias_historico_ocorrencia_id_data_hora_utc",
                table: "ocorrencias_historico",
                columns: new[] { "ocorrencia_id", "data_hora_utc" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ocorrencias_historico");
        }
    }
}
