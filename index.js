const {
  Client,
  GatewayIntentBits,
  PermissionsBitField,
  ChannelType,
  SlashCommandBuilder,
  REST,
  Routes
} = require("discord.js");

const TOKEN = process.env.TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once("ready", async () => {
  console.log(`✅ Logado como ${client.user.tag}`);

  const commands = [
    new SlashCommandBuilder()
      .setName("create")
      .setDescription("Cria um servidor organizado")
      .addStringOption(option =>
        option
          .setName("descricao")
          .setDescription("Descreva o servidor")
          .setRequired(true)
      )
      .toJSON()
  ];

  const rest = new REST({ version: "10" }).setToken(TOKEN);

  try {
    await rest.put(
      Routes.applicationCommands(CLIENT_ID),
      { body: commands }
    );

    console.log("✅ Slash command registrada.");
  } catch (err) {
    console.error(err);
  }
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "create") {

    const descricao = interaction.options.getString("descricao");

    if (
      !interaction.member.permissions.has(
        PermissionsBitField.Flags.Administrator
      )
    ) {
      return interaction.reply({
        content: "❌ Você precisa ser administrador.",
        ephemeral: true
      });
    }

    await interaction.reply({
      content: "🚀 Criando estrutura do servidor...",
      ephemeral: true
    });

    const guild = interaction.guild;

    try {

      const dono = await guild.roles.create({
        name: "👑 Dono",
        color: "Gold"
      });

      const admin = await guild.roles.create({
        name: "🛡️ Administrador",
        color: "Red"
      });

      const mod = await guild.roles.create({
        name: "⚙️ Moderador",
        color: "Blue"
      });

      const membro = await guild.roles.create({
        name: "👤 Membro",
        color: "Green"
      });

      const info = await guild.channels.create({
        name: "📌・INFORMAÇÕES",
        type: ChannelType.GuildCategory
      });

      await guild.channels.create({
        name: "👋・boas-vindas",
        type: ChannelType.GuildText,
        parent: info.id
      });

      await guild.channels.create({
        name: "📜・regras",
        type: ChannelType.GuildText,
        parent: info.id
      });

      await guild.channels.create({
        name: "📢・anuncios",
        type: ChannelType.GuildText,
        parent: info.id
      });

      const comunidade = await guild.channels.create({
        name: "💬・COMUNIDADE",
        type: ChannelType.GuildCategory
      });

      await guild.channels.create({
        name: "💭・geral",
        type: ChannelType.GuildText,
        parent: comunidade.id
      });

      await guild.channels.create({
        name: "😂・memes",
        type: ChannelType.GuildText,
        parent: comunidade.id
      });

      await guild.channels.create({
        name: "📸・midia",
        type: ChannelType.GuildText,
        parent: comunidade.id
      });

      const voz = await guild.channels.create({
        name: "🎤・VOZ",
        type: ChannelType.GuildCategory
      });

      await guild.channels.create({
        name: "🔊 Geral",
        type: ChannelType.GuildVoice,
        parent: voz.id
      });

      await guild.channels.create({
        name: "🎮 Squad 1",
        type: ChannelType.GuildVoice,
        parent: voz.id
      });

      await guild.channels.create({
        name: "🎮 Squad 2",
        type: ChannelType.GuildVoice,
        parent: voz.id
      });

      const staff = await guild.channels.create({
        name: "🛠️・STAFF",
        type: ChannelType.GuildCategory
      });

      await guild.channels.create({
        name: "📋・comandos-staff",
        type: ChannelType.GuildText,
        parent: staff.id
      });

      await guild.channels.create({
        name: "📞・reuniao-staff",
        type: ChannelType.GuildVoice,
        parent: staff.id
      });

      const canal = guild.channels.cache.find(
        c => c.name.includes("boas-vindas")
      );

      if (canal) {
        canal.send(
`# 👋 Bem-vindo!

### Descrição informada:
${descricao}

Servidor configurado automaticamente pelo bot.`
        );
      }

      await interaction.followUp({
        content: "✅ Estrutura criada com sucesso!"
      });

    } catch (err) {
      console.error(err);

      await interaction.followUp({
        content: "❌ Ocorreu um erro ao criar a estrutura."
      });
    }
  }
});

client.login(TOKEN);
